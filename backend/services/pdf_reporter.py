import io
import os
from datetime import datetime
from typing import List, Dict, Any, Optional
from reportlab.lib.pagesizes import A4, letter, landscape
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch, cm
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, Image
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.fonts import addMapping
import pandas as pd
from pathlib import Path
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

# Регистрация шрифтов для поддержки русского текста
def register_fonts():
    try:
        # Попробуем найти шрифт в разных местах
        font_paths = [
            'static/fonts/DejaVuSans.ttf',
            '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
            'C:/Windows/Fonts/arial.ttf'
        ]
        
        for font_path in font_paths:
            if os.path.exists(font_path):
                pdfmetrics.registerFont(TTFont('DejaVu', font_path))
                pdfmetrics.registerFont(TTFont('DejaVu-Bold', font_path))
                addMapping('DejaVu', 0, 0, 'DejaVu')
                addMapping('DejaVu', 1, 0, 'DejaVu-Bold')
                return True
        
        # Если не нашли, используем стандартный
        return False
    except:
        return False

register_fonts()

class PDFReporter:
    """Класс для генерации PDF отчетов"""
    
    def __init__(self, output_path: Optional[str] = None):
        self.output_path = output_path or f"reports/report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.pdf"
        os.makedirs(os.path.dirname(self.output_path), exist_ok=True)
        
        # Стили для текста
        self.styles = getSampleStyleSheet()
        self._create_custom_styles()
    
    def _create_custom_styles(self):
        """Создание кастомных стилей"""
        self.styles.add(ParagraphStyle(
            name='Title',
            parent=self.styles['Heading1'],
            fontSize=24,
            alignment=TA_CENTER,
            spaceAfter=30,
            textColor=colors.HexColor('#2c3e50')
        ))
        
        self.styles.add(ParagraphStyle(
            name='Subtitle',
            parent=self.styles['Normal'],
            fontSize=14,
            alignment=TA_CENTER,
            spaceAfter=20,
            textColor=colors.HexColor('#7f8c8d')
        ))
        
        self.styles.add(ParagraphStyle(
            name='Header',
            parent=self.styles['Normal'],
            fontSize=12,
            alignment=TA_LEFT,
            textColor=colors.HexColor('#34495e'),
            fontName='DejaVu-Bold'
        ))
        
        self.styles.add(ParagraphStyle(
            name='Body',
            parent=self.styles['Normal'],
            fontSize=10,
            alignment=TA_LEFT,
            textColor=colors.HexColor('#2c3e50'),
            fontName='DejaVu'
        ))
    
    def create_title_page(self, title: str, subtitle: str = "") -> List:
        """Создание титульной страницы"""
        elements = []
        
        # Добавляем пустое пространство вверху
        elements.append(Spacer(1, 3*inch))
        
        # Заголовок
        elements.append(Paragraph(title, self.styles['Title']))
        
        if subtitle:
            elements.append(Paragraph(subtitle, self.styles['Subtitle']))
        
        # Информация о генерации отчета
        elements.append(Spacer(1, 2*inch))
        elements.append(Paragraph(
            f"Отчет сгенерирован: {datetime.now().strftime('%d.%m.%Y %H:%M')}",
            self.styles['Body']
        ))
        
        return elements
    
    def create_table(self, data: List[List[str]], headers: List[str]) -> Table:
        """Создание таблицы с данными"""
        table_data = [headers] + data
        
        table = Table(table_data, repeatRows=1)
        
        # Стили для таблицы
        style = TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#34495e')),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'DejaVu-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 11),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
            ('BACKGROUND', (0, 1), (-1, -1), colors.HexColor('#f8f9fa')),
            ('GRID', (0, 0), (-1, -1), 1, colors.HexColor('#dee2e6')),
            ('FONTNAME', (0, 1), (-1, -1), 'DejaVu'),
            ('FONTSIZE', (0, 1), (-1, -1), 9),
            ('TOPPADDING', (0, 1), (-1, -1), 6),
            ('BOTTOMPADDING', (0, 1), (-1, -1), 6),
        ])
        
        # Чередование цветов строк
        for i in range(1, len(table_data)):
            if i % 2 == 0:
                style.add('BACKGROUND', (0, i), (-1, i), colors.HexColor('#e9ecef'))
        
        table.setStyle(style)
        return table
    
    def create_summary_section(self, summary_data: Dict[str, Any]) -> List:
        """Создание раздела с итоговой статистикой"""
        elements = []
        
        elements.append(Paragraph("Статистика", self.styles['Header']))
        elements.append(Spacer(1, 0.2*inch))
        
        # Создаем таблицу со статистикой
        summary_table_data = []
        for key, value in summary_data.items():
            summary_table_data.append([key, str(value)])
        
        table = Table(summary_table_data, colWidths=[4*cm, 4*cm])
        style = TableStyle([
            ('FONTNAME', (0, 0), (-1, -1), 'DejaVu'),
            ('FONTSIZE', (0, 0), (-1, -1), 10),
            ('GRID', (0, 0), (-1, -1), 1, colors.HexColor('#dee2e6')),
            ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#f1f8e9')),
        ])
        table.setStyle(style)
        
        elements.append(table)
        elements.append(Spacer(1, 0.5*inch))
        
        return elements
    
    def generate_songs_report(self, songs_data: List[Dict], report_title: str = "Отчет по песням") -> str:
        """Генерация отчета по песням"""
        
        # Создаем документ
        doc = SimpleDocTemplate(
            self.output_path,
            pagesize=A4,
            rightMargin=72,
            leftMargin=72,
            topMargin=72,
            bottomMargin=72
        )
        
        elements = []
        
        # Титульная страница
        elements.extend(self.create_title_page(
            title=report_title,
            subtitle=f"Всего песен: {len(songs_data)}"
        ))
        
        # Добавляем разрыв страницы
        elements.append(Spacer(1, 0.5*inch))
        
        # Подготовка данных для таблицы
        table_data = []
        for i, song in enumerate(songs_data, 1):
            table_data.append([
                str(i),
                song.get('song_name', ''),
                song.get('song_length', ''),
                song.get('genre', ''),
                song.get('language', ''),
                song.get('album', '')
            ])
        
        # Заголовки таблицы
        headers = ['№', 'Название песни', 'Длительность', 'Жанр', 'Язык', 'Альбом']
        
        # Создаем таблицу
        table = self.create_table(table_data, headers)
        elements.append(table)
        
        # Статистика
        if songs_data:
            summary = {
                "Всего песен": len(songs_data),
                "Средняя длительность": f"{sum(s.get('song_length', 0) for s in songs_data) / len(songs_data):.2f} сек",
                "Уникальных жанров": len(set(s.get('genre', '') for s in songs_data)),
                "Уникальных языков": len(set(s.get('language', '') for s in songs_data))
            }
            elements.extend(self.create_summary_section(summary))
        
        # Собираем документ
        doc.build(elements)
        return self.output_path
    
    def generate_subscriptions_report(self, subscriptions_data: List[Dict], report_title: str = "Отчет по подпискам") -> str:
        """Генерация отчета по подпискам"""
        
        doc = SimpleDocTemplate(
            self.output_path,
            pagesize=A4,
            rightMargin=72,
            leftMargin=72,
            topMargin=72,
            bottomMargin=72
        )
        
        elements = []
        
        # Титульная страница
        elements.extend(self.create_title_page(
            title=report_title,
            subtitle=f"Всего подписок: {len(subscriptions_data)}"
        ))
        
        elements.append(Spacer(1, 0.5*inch))
        
        # Подготовка данных
        table_data = []
        from datetime import datetime
        
        for i, sub in enumerate(subscriptions_data, 1):
            start_date = sub.get('start_date')
            end_date = sub.get('end_date')
            
            if start_date and isinstance(start_date, str):
                try:
                    start_date = datetime.fromisoformat(start_date.replace('Z', '+00:00')).strftime('%d.%m.%Y')
                except:
                    start_date = str(start_date)
            
            if end_date and isinstance(end_date, str):
                try:
                    end_date = datetime.fromisoformat(end_date.replace('Z', '+00:00')).strftime('%d.%m.%Y')
                except:
                    end_date = str(end_date)
            
            table_data.append([
                str(i),
                sub.get('listener_name', ''),
                sub.get('tariff_name', ''),
                sub.get('price', ''),
                start_date or '',
                end_date or '',
                'Активна' if sub.get('is_active', False) else 'Истекла'
            ])
        
        headers = ['№', 'Слушатель', 'Тариф', 'Цена', 'Начало', 'Окончание', 'Статус']
        
        table = self.create_table(table_data, headers)
        elements.append(table)
        
        # Статистика
        if subscriptions_data:
            active_count = sum(1 for s in subscriptions_data if s.get('is_active', False))
            total_price = sum(s.get('price', 0) for s in subscriptions_data)
            
            summary = {
                "Всего подписок": len(subscriptions_data),
                "Активные подписки": active_count,
                "Неактивные подписки": len(subscriptions_data) - active_count,
                "Общий доход": f"{total_price:.2f} руб",
                "Средняя цена": f"{total_price / len(subscriptions_data):.2f} руб"
            }
            elements.extend(self.create_summary_section(summary))
        
        doc.build(elements)
        return self.output_path
    
    def generate_users_report(self, users_data: List[Dict], report_title: str = "Отчет по пользователям") -> str:
        """Генерация отчета по пользователям"""
        
        doc = SimpleDocTemplate(
            self.output_path,
            pagesize=A4,
            rightMargin=72,
            leftMargin=72,
            topMargin=72,
            bottomMargin=72
        )
        
        elements = []
        
        # Титульная страница
        elements.extend(self.create_title_page(
            title=report_title,
            subtitle=f"Всего пользователей: {len(users_data)}"
        ))
        
        elements.append(Spacer(1, 0.5*inch))
        
        # Подготовка данных
        table_data = []
        for i, user in enumerate(users_data, 1):
            table_data.append([
                str(i),
                user.get('user_name', ''),
                user.get('email', ''),
                user.get('user_type', ''),
                user.get('created_at', ''),
                'Да' if user.get('has_subscription', False) else 'Нет'
            ])
        
        headers = ['№', 'Имя пользователя', 'Email', 'Тип', 'Дата регистрации', 'Подписка']
        
        table = self.create_table(table_data, headers)
        elements.append(table)
        
        # Статистика
        if users_data:
            user_types = {}
            for user in users_data:
                user_type = user.get('user_type', 'Unknown')
                user_types[user_type] = user_types.get(user_type, 0) + 1
            
            summary = {
                "Всего пользователей": len(users_data),
                "Слушателей": user_types.get('listener', 0),
                "Исполнителей": user_types.get('singer', 0),
                "Администраторов": user_types.get('admin', 0),
                "С подпиской": sum(1 for u in users_data if u.get('has_subscription', False))
            }
            elements.extend(self.create_summary_section(summary))
        
        doc.build(elements)
        return self.output_path
    
    def generate_combined_report(self, 
                                 songs_data: List[Dict],
                                 subscriptions_data: List[Dict],
                                 users_data: List[Dict]) -> str:
        """Генерация комплексного отчета"""
        
        output_path = f"reports/full_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.pdf"
        self.output_path = output_path
        
        doc = SimpleDocTemplate(
            self.output_path,
            pagesize=A4,
            rightMargin=72,
            leftMargin=72,
            topMargin=72,
            bottomMargin=72
        )
        
        elements = []
        
        # Титульная страница
        elements.extend(self.create_title_page(
            title="Комплексный отчет музыкального сервиса",
            subtitle="Статистика за все время"
        ))
        
        # Раздел с пользователями
        elements.append(Paragraph("Пользователи", self.styles['Header']))
        elements.append(Spacer(1, 0.2*inch))
        
        if users_data:
            summary = {
                "Всего пользователей": len(users_data),
                "Слушателей": sum(1 for u in users_data if u.get('user_type') == 'listener'),
                "Исполнителей": sum(1 for u in users_data if u.get('user_type') == 'singer'),
                "Администраторов": sum(1 for u in users_data if u.get('user_type') == 'admin')
            }
            
            summary_table_data = [[k, str(v)] for k, v in summary.items()]
            table = Table(summary_table_data, colWidths=[6*cm, 3*cm])
            table.setStyle(TableStyle([
                ('FONTNAME', (0, 0), (-1, -1), 'DejaVu'),
                ('GRID', (0, 0), (-1, -1), 1, colors.grey),
            ]))
            elements.append(table)
        
        elements.append(Spacer(1, 0.5*inch))
        
        # Раздел с подписками
        elements.append(Paragraph("Подписки", self.styles['Header']))
        elements.append(Spacer(1, 0.2*inch))
        
        if subscriptions_data:
            active_count = sum(1 for s in subscriptions_data if s.get('is_active', False))
            total_price = sum(s.get('price', 0) for s in subscriptions_data)
            
            summary = {
                "Всего подписок": len(subscriptions_data),
                "Активных": active_count,
                "Общий доход": f"{total_price:.2f} руб"
            }
            
            summary_table_data = [[k, str(v)] for k, v in summary.items()]
            table = Table(summary_table_data, colWidths=[6*cm, 3*cm])
            table.setStyle(TableStyle([
                ('FONTNAME', (0, 0), (-1, -1), 'DejaVu'),
                ('GRID', (0, 0), (-1, -1), 1, colors.grey),
            ]))
            elements.append(table)
        
        elements.append(Spacer(1, 0.5*inch))
        
        # Раздел с песнями
        elements.append(Paragraph("Музыкальный контент", self.styles['Header']))
        elements.append(Spacer(1, 0.2*inch))
        
        if songs_data:
            summary = {
                "Всего песен": len(songs_data),
                "Уникальных жанров": len(set(s.get('genre', '') for s in songs_data)),
                "Уникальных языков": len(set(s.get('language', '') for s in songs_data))
            }
            
            summary_table_data = [[k, str(v)] for k, v in summary.items()]
            table = Table(summary_table_data, colWidths=[6*cm, 3*cm])
            table.setStyle(TableStyle([
                ('FONTNAME', (0, 0), (-1, -1), 'DejaVu'),
                ('GRID', (0, 0), (-1, -1), 1, colors.grey),
            ]))
            elements.append(table)
        
        # Заключение
        elements.append(Spacer(1, inch))
        elements.append(Paragraph(
            f"Отчет сгенерирован {datetime.now().strftime('%d.%m.%Y %H:%M')}",
            ParagraphStyle(name='Footer', fontSize=9, alignment=TA_CENTER)
        ))
        
        doc.build(elements)
        return self.output_path

    async def generate_report_from_db(self, 
                                    session: AsyncSession, 
                                    report_type: str,
                                    filters: Optional[Dict] = None) -> str:
        """Генерация отчета напрямую из базы данных"""
        
        from repositories.song_repository import SongRepository
        from repositories.subscription_repository import SubscriptionRepository
        from repositories.listener_repository import ListenerRepository
        from repositories.singer_repository import SingerRepository
        from repositories.admin_repository import AdminRepository
        
        if report_type == 'songs':
            repo = SongRepository(session)
            songs = await repo.get_all()
            
            songs_data = []
            for song in songs:
                songs_data.append({
                    'song_name': song.song_name,
                    'song_length': song.song_length,
                    'genre': song.genre.genre_name if song.genre else '',
                    'language': song.language.language_name if song.language else '',
                    'album': song.album.album_name if song.album else ''
                })
            
            return self.generate_songs_report(songs_data)
        
        elif report_type == 'subscriptions':
            repo = SubscriptionRepository(session)
            subscriptions = await repo.get_all()
            
            subs_data = []
            from datetime import datetime
            for sub in subscriptions:
                subs_data.append({
                    'listener_name': sub.listener.user_name if sub.listener else '',
                    'tariff_name': sub.tariff.tariff_name if sub.tariff else '',
                    'price': sub.tariff.price if sub.tariff else 0,
                    'start_date': sub.start_date.isoformat() if sub.start_date else '',
                    'end_date': sub.end_date.isoformat() if sub.end_date else '',
                    'is_active': sub.end_date > datetime.utcnow() if sub.end_date else False
                })
            
            return self.generate_subscriptions_report(subs_data)
        
        elif report_type == 'users':
            users_data = []
            
            # Собираем всех пользователей
            listener_repo = ListenerRepository(session)
            singer_repo = SingerRepository(session)
            admin_repo = AdminRepository(session)
            
            listeners = await listener_repo.get_all()
            singers = await singer_repo.get_all()
            admins = await admin_repo.get_all()
            
            for listener in listeners:
                users_data.append({
                    'user_name': listener.user_name,
                    'email': listener.email,
                    'user_type': 'listener',
                    'created_at': listener.created_at.strftime('%d.%m.%Y'),
                    'has_subscription': listener.subscription is not None
                })
            
            for singer in singers:
                users_data.append({
                    'user_name': singer.user_name,
                    'email': singer.email,
                    'user_type': 'singer',
                    'created_at': singer.created_at.strftime('%d.%m.%Y'),
                    'has_subscription': False  # У исполнителей нет подписок
                })
            
            for admin in admins:
                users_data.append({
                    'user_name': admin.user_name,
                    'email': admin.email,
                    'user_type': 'admin',
                    'created_at': admin.created_at.strftime('%d.%m.%Y'),
                    'has_subscription': False
                })
            
            return self.generate_users_report(users_data)
        
        else:
            raise ValueError(f"Неизвестный тип отчета: {report_type}")