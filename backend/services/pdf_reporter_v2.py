import io
import os
from datetime import datetime, timedelta
from typing import List, Dict, Any, Optional
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch, cm
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, Image, PageBreak
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT, TA_JUSTIFY
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.fonts import addMapping
import pandas as pd
from pathlib import Path
import statistics
from collections import Counter

class PDFReporterV2:
    """Улучшенный класс для генерации PDF отчетов с Times New Roman 14pt"""
    
    def __init__(self, output_path: Optional[str] = None):
        self.output_path = output_path or f"reports/report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.pdf"
        os.makedirs(os.path.dirname(self.output_path), exist_ok=True)
        
        # Регистрация шрифтов Times New Roman
        self._register_times_fonts()
        
        # Стили для текста
        self.styles = getSampleStyleSheet()
        self._create_custom_styles()
    
    def _register_times_fonts(self):
        """Регистрация шрифтов Times New Roman"""
        try:
            # Основные пути к шрифтам
            font_dir = "static/fonts"
            regular_path = os.path.join(font_dir, "Times_New_Roman.ttf")
            bold_path = os.path.join(font_dir, "Times_New_Roman_Bold.ttf")
            italic_path = os.path.join(font_dir, "Times_New_Roman_Italic.ttf")
            
            # Регистрация шрифтов
            pdfmetrics.registerFont(TTFont('Times-Roman', regular_path))
            pdfmetrics.registerFont(TTFont('Times-Bold', bold_path))
            pdfmetrics.registerFont(TTFont('Times-Italic', italic_path))
            
            # Сопоставление
            addMapping('Times-Roman', 0, 0, 'Times-Roman')  # normal, normal -> Times-Roman
            addMapping('Times-Roman', 1, 0, 'Times-Bold')   # bold, normal -> Times-Bold
            addMapping('Times-Roman', 0, 1, 'Times-Italic') # normal, italic -> Times-Italic
            
            self.font_name = 'Times-Roman'
            self.bold_font_name = 'Times-Bold'
            print("✓ Шрифты Times New Roman успешно зарегистрированы")
            
        except Exception as e:
            print(f"⚠ Ошибка регистрации Times New Roman: {e}")
            # Резервный шрифт
            try:
                pdfmetrics.registerFont(TTFont('DejaVu', 'static/fonts/DejaVuSans.ttf'))
                self.font_name = 'DejaVu'
                self.bold_font_name = 'DejaVu'
                print("✓ Используется резервный шрифт DejaVu")
            except:
                self.font_name = 'Helvetica'
                self.bold_font_name = 'Helvetica-Bold'
                print("⚠ Используются стандартные шрифты Helvetica")
    
    def _create_custom_styles(self):
        """Создание кастомных стилей с Times New Roman 14pt"""
        
        # Основной текст - Times New Roman 14pt
        self.styles.add(ParagraphStyle(
            name='Normal-14',
            parent=self.styles['Normal'],
            fontSize=14,
            fontName=self.font_name,
            leading=18,  # межстрочный интервал
            alignment=TA_JUSTIFY,
            spaceAfter=6,
            textColor=colors.black
        ))
        
        # Заголовок 1
        self.styles.add(ParagraphStyle(
            name='Title-1',
            parent=self.styles['Heading1'],
            fontSize=22,
            fontName=self.bold_font_name,
            alignment=TA_CENTER,
            spaceAfter=20,
            spaceBefore=30,
            textColor=colors.HexColor('#1a237e')
        ))
        
        # Заголовок 2
        self.styles.add(ParagraphStyle(
            name='Title-2',
            parent=self.styles['Heading2'],
            fontSize=18,
            fontName=self.bold_font_name,
            alignment=TA_LEFT,
            spaceAfter=15,
            spaceBefore=20,
            textColor=colors.HexColor('#283593'),
            leftIndent=10
        ))
        
        # Заголовок 3
        self.styles.add(ParagraphStyle(
            name='Title-3',
            parent=self.styles['Heading3'],
            fontSize=16,
            fontName=self.bold_font_name,
            alignment=TA_LEFT,
            spaceAfter=10,
            spaceBefore=15,
            textColor=colors.HexColor('#3949ab'),
            leftIndent=15
        ))
        
        # Подзаголовок
        self.styles.add(ParagraphStyle(
            name='Subtitle',
            parent=self.styles['Normal'],
            fontSize=14,
            fontName=self.font_name,
            alignment=TA_CENTER,
            spaceAfter=20,
            textColor=colors.HexColor('#5c6bc0'),
            italic=True
        ))
        
        # Выделенный текст
        self.styles.add(ParagraphStyle(
            name='Highlight',
            parent=self.styles['Normal'],
            fontSize=14,
            fontName=self.bold_font_name,
            alignment=TA_LEFT,
            spaceAfter=8,
            textColor=colors.HexColor('#0d47a1'),
            backColor=colors.HexColor('#e3f2fd'),
            borderPadding=5,
            borderRadius=3
        ))
        
        # Текст таблицы
        self.styles.add(ParagraphStyle(
            name='Table-Text',
            parent=self.styles['Normal'],
            fontSize=12,
            fontName=self.font_name,
            alignment=TA_LEFT,
            leading=14
        ))
        
        # Сноска/подпись
        self.styles.add(ParagraphStyle(
            name='Caption',
            parent=self.styles['Normal'],
            fontSize=12,
            fontName=self.font_name,
            alignment=TA_CENTER,
            textColor=colors.gray,
            spaceBefore=5
        ))
        
        # Цитата
        self.styles.add(ParagraphStyle(
            name='Quote',
            parent=self.styles['Normal'],
            fontSize=13,
            fontName=self.font_name,
            alignment=TA_JUSTIFY,
            leftIndent=20,
            rightIndent=20,
            spaceBefore=10,
            spaceAfter=10,
            textColor=colors.HexColor('#546e7a'),
            borderLeftColor=colors.HexColor('#90a4ae'),
            borderLeftWidth=3,
            borderLeftPadding=10
        ))
    
    def create_title_page(self, title: str, subtitle: str = "", 
                         client_name: str = "", report_date: str = None) -> List:
        """Создание титульной страницы"""
        elements = []
        
        # Логотип или заголовок системы (опционально)
        elements.append(Spacer(1, 2*inch))
        
        # Основной заголовок
        elements.append(Paragraph(title, self.styles['Title-1']))
        
        if subtitle:
            elements.append(Paragraph(subtitle, self.styles['Subtitle']))
        
        # Информация о клиенте
        if client_name:
            elements.append(Spacer(1, 1.5*inch))
            elements.append(Paragraph(
                f"Отчет подготовлен для: {client_name}",
                ParagraphStyle(
                    name='ClientInfo',
                    fontSize=14,
                    fontName=self.font_name,
                    alignment=TA_CENTER,
                    spaceAfter=10
                )
            ))
        
        # Информация о дате
        report_date = report_date or datetime.now().strftime('%d.%m.%Y')
        elements.append(Spacer(1, 1*inch))
        elements.append(Paragraph(
            f"Дата формирования отчета: {report_date}",
            ParagraphStyle(
                name='DateInfo',
                fontSize=13,
                fontName=self.font_name,
                alignment=TA_CENTER,
                textColor=colors.gray
            )
        ))
        
        elements.append(Spacer(1, 0.5*inch))
        elements.append(Paragraph(
            "Музыкальный сервис SoundWave",
            ParagraphStyle(
                name='ServiceName',
                fontSize=12,
                fontName=self.font_name,
                alignment=TA_CENTER,
                textColor=colors.HexColor('#78909c')
            )
        ))
        
        return elements
    
    def create_table(self, data: List[List[str]], headers: List[str], 
                    col_widths: Optional[List] = None, 
                    style: Optional[str] = 'default') -> Table:
        """Создание таблицы с данными"""
        table_data = [headers] + data
        
        if col_widths:
            table = Table(table_data, colWidths=col_widths, repeatRows=1)
        else:
            table = Table(table_data, repeatRows=1)
        
        # Стили для таблицы
        if style == 'default':
            table_style = TableStyle([
                # Заголовок таблицы
                ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#1a237e')),
                ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
                ('ALIGN', (0, 0), (-1, 0), 'CENTER'),
                ('FONTNAME', (0, 0), (-1, 0), self.bold_font_name),
                ('FONTSIZE', (0, 0), (-1, 0), 13),
                ('BOTTOMPADDING', (0, 0), (-1, 0), 10),
                ('TOPPADDING', (0, 0), (-1, 0), 10),
                
                # Данные таблицы
                ('BACKGROUND', (0, 1), (-1, -1), colors.HexColor('#fafafa')),
                ('TEXTCOLOR', (0, 1), (-1, -1), colors.black),
                ('ALIGN', (0, 1), (-1, -1), 'LEFT'),
                ('FONTNAME', (0, 1), (-1, -1), self.font_name),
                ('FONTSIZE', (0, 1), (-1, -1), 12),
                ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#e0e0e0')),
                ('TOPPADDING', (0, 1), (-1, -1), 6),
                ('BOTTOMPADDING', (0, 1), (-1, -1), 6),
                ('LEFTPADDING', (0, 0), (-1, -1), 8),
                ('RIGHTPADDING', (0, 0), (-1, -1), 8),
            ])
        
        elif style == 'minimal':
            table_style = TableStyle([
                ('FONTNAME', (0, 0), (-1, -1), self.font_name),
                ('FONTSIZE', (0, 0), (-1, -1), 12),
                ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#bdbdbd')),
                ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                ('TOPPADDING', (0, 0), (-1, -1), 4),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
            ])
        
        elif style == 'zebra':
            table_style = TableStyle([
                ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#283593')),
                ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
                ('FONTNAME', (0, 0), (-1, 0), self.bold_font_name),
                ('FONTSIZE', (0, 0), (-1, 0), 13),
                ('ALIGN', (0, 0), (-1, 0), 'CENTER'),
                
                ('FONTNAME', (0, 1), (-1, -1), self.font_name),
                ('FONTSIZE', (0, 1), (-1, -1), 12),
                ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#e0e0e0')),
                
                # Чередование цветов строк
                ('BACKGROUND', (0, 1), (-1, -1), colors.HexColor('#ffffff')),
            ])
            for i in range(1, len(table_data)):
                if i % 2 == 0:
                    table_style.add('BACKGROUND', (0, i), (-1, i), colors.HexColor('#f5f5f5'))
        
        table.setStyle(table_style)
        return table
    
    def create_stat_card(self, title: str, value: str, description: str = "", 
                        color: str = '#283593') -> Table:
        """Создание карточки со статистикой"""
        card_data = [
            [Paragraph(title, ParagraphStyle(
                name='CardTitle',
                fontSize=13,
                fontName=self.bold_font_name,
                alignment=TA_CENTER,
                textColor=colors.white
            ))], 
            [Paragraph(value, ParagraphStyle(
                name='CardValue',
                fontSize=20,
                fontName=self.bold_font_name,
                alignment=TA_CENTER,
                textColor=colors.white
            ))]
        ]
        
        if description:
            card_data.append([Paragraph(description, ParagraphStyle(
                name='CardDesc',
                fontSize=11,
                fontName=self.font_name,
                alignment=TA_CENTER,
                textColor=colors.white
            ))])
        
        card = Table(card_data, colWidths=[4*cm])
        card.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor(color)),
            ('BOX', (0, 0), (-1, -1), 1, colors.HexColor('#ffffff')),
            ('ROUNDEDCORNERS', [10, 10, 10, 10]),
            ('TOPPADDING', (0, 0), (-1, -1), 10),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 10),
        ]))
        
        return card
    
    def generate_admin_report(self, 
                            tariffs_data: List[Dict],
                            subscriptions_data: List[Dict],
                            users_data: List[Dict],
                            admin_name: str = "Администратор") -> str:
        """
        Генерация отчета администратора
        
        Включает:
        - Все доступные тарифы
        - Статистика использования тарифов
        - Активность пользователей
        - Финансовая статистика
        """
        
        output_path = f"reports/admin_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.pdf"
        
        doc = SimpleDocTemplate(
            output_path,
            pagesize=A4,
            rightMargin=72,
            leftMargin=72,
            topMargin=72,
            bottomMargin=72,
            title=f"Отчет администратора {admin_name}"
        )
        
        elements = []
        
        # Титульная страница
        elements.extend(self.create_title_page(
            title="ОТЧЕТ АДМИНИСТРАТОРА",
            subtitle="Анализ работы музыкального сервиса",
            client_name=admin_name
        ))
        
        elements.append(PageBreak())
        
        # Раздел 1: Общая статистика
        elements.append(Paragraph("1. ОБЩАЯ СТАТИСТИКА СИСТЕМЫ", self.styles['Title-2']))
        elements.append(Spacer(1, 0.2*inch))
        
        # Карточки со статистикой
        stats_data = [
            ("Всего пользователей", str(len(users_data)), "зарегистрировано в системе"),
            ("Активных подписок", str(len([s for s in subscriptions_data if s.get('is_active', False)])), "на текущий момент"),
            ("Доступных тарифов", str(len(tariffs_data)), "для подключения"),
            ("Общий доход", f"{sum(t.get('total_income', 0) for t in tariffs_data):.2f} руб.", "за все время")
        ]
        
        # Создаем таблицу с карточками статистики
        stats_table_data = []
        for i in range(0, len(stats_data), 2):
            row = []
            for j in range(2):
                if i + j < len(stats_data):
                    title, value, desc = stats_data[i + j]
                    card = self.create_stat_card(
                        title=title,
                        value=value,
                        description=desc,
                        color=['#283593', '#1565c0', '#0277bd', '#00838f'][(i+j) % 4]
                    )
                    row.append(card)
                else:
                    row.append(Spacer(1, 1))
            
            stats_table_data.append(row)
        
        stats_table = Table(stats_table_data, colWidths=[3*inch, 3*inch])
        stats_table.setStyle(TableStyle([
            ('VALIGN', (0, 0), (-1, -1), 'TOP'),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('TOPPADDING', (0, 0), (-1, -1), 5),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 10),
        ]))
        
        elements.append(stats_table)
        elements.append(Spacer(1, 0.3*inch))
        
        # Раздел 2: Тарифы и их использование
        elements.append(Paragraph("2. АНАЛИЗ ТАРИФОВ", self.styles['Title-2']))
        elements.append(Spacer(1, 0.2*inch))
        
        # Таблица тарифов
        tariffs_table_data = []
        for tariff in tariffs_data:
            usage_percent = (tariff.get('subscription_count', 0) / max(len(subscriptions_data), 1)) * 100
            tariffs_table_data.append([
                tariff.get('tariff_name', ''),
                f"{tariff.get('price', 0):.2f} руб.",
                str(tariff.get('subscription_count', 0)),
                f"{usage_percent:.1f}%",
                f"{tariff.get('total_income', 0):.2f} руб."
            ])
        
        elements.append(self.create_table(
            data=tariffs_table_data,
            headers=['Название тарифа', 'Стоимость', 'Кол-во подписок', 'Доля рынка', 'Общий доход'],
            style='zebra'
        ))
        
        elements.append(Spacer(1, 0.3*inch))
        
        # Раздел 3: Статистика по пользователям
        elements.append(Paragraph("3. СТАТИСТИКА ПОЛЬЗОВАТЕЛЕЙ", self.styles['Title-2']))
        elements.append(Spacer(1, 0.2*inch))
        
        # Распределение по типам пользователей
        user_types = {}
        for user in users_data:
            user_type = user.get('user_type', 'Неизвестно')
            user_types[user_type] = user_types.get(user_type, 0) + 1
        
        user_stats_data = []
        for user_type, count in user_types.items():
            percentage = (count / len(users_data)) * 100
            user_stats_data.append([
                user_type,
                str(count),
                f"{percentage:.1f}%"
            ])
        
        elements.append(self.create_table(
            data=user_stats_data,
            headers=['Тип пользователя', 'Количество', 'Доля'],
            style='minimal'
        ))
        
        elements.append(Spacer(1, 0.3*inch))
        
        # Раздел 4: Выводы и рекомендации
        elements.append(Paragraph("4. ВЫВОДЫ И РЕКОМЕНДАЦИИ", self.styles['Title-2']))
        elements.append(Spacer(1, 0.2*inch))
        
        # Самый популярный тариф
        most_popular = max(tariffs_data, key=lambda x: x.get('subscription_count', 0), default={})
        
        conclusions = [
            f"Наиболее популярный тариф: <b>{most_popular.get('tariff_name', 'Нет данных')}</b> "
            f"({most_popular.get('subscription_count', 0)} пользователей)",
            
            f"Самый доходный тариф: <b>{max(tariffs_data, key=lambda x: x.get('total_income', 0), default={}).get('tariff_name', 'Нет данных')}</b>",
            
            f"Доля активных подписок: <b>{(len([s for s in subscriptions_data if s.get('is_active', False)]) / max(len(subscriptions_data), 1)) * 100:.1f}%</b>",
            
            "Рекомендации: " + ("Рассмотрите возможность введения новых тарифных планов" 
                               if len(tariffs_data) < 4 else "Оптимизируйте существующие тарифы")
        ]
        
        for i, conclusion in enumerate(conclusions, 1):
            elements.append(Paragraph(
                f"{i}. {conclusion}",
                ParagraphStyle(
                    name='Conclusion',
                    fontSize=14,
                    fontName=self.font_name,
                    alignment=TA_JUSTIFY,
                    spaceAfter=8,
                    leftIndent=20
                )
            ))
        
        # Подпись
        elements.append(Spacer(1, 0.5*inch))
        elements.append(Paragraph(
            f"Отчет сформирован автоматически {datetime.now().strftime('%d.%m.%Y в %H:%M')}",
            ParagraphStyle(
                name='Signature',
                fontSize=12,
                fontName=self.font_name,
                alignment=TA_CENTER,
                textColor=colors.gray
            )
        ))
        
        doc.build(elements)
        return output_path
    
    def generate_singer_report(self, 
                             singer_data: Dict,
                             songs_data: List[Dict],
                             albums_data: List[Dict],
                             listening_stats: Optional[List[Dict]] = None) -> str:
        """
        Генерация отчета исполнителя
        
        Включает:
        - Информация об исполнителе
        - Треки и альбомы
        - Статистика прослушиваний
        - Популярность контента
        """
        
        output_path = f"reports/singer_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.pdf"
        
        doc = SimpleDocTemplate(
            output_path,
            pagesize=A4,
            rightMargin=72,
            leftMargin=72,
            topMargin=72,
            bottomMargin=72,
            title=f"Отчет исполнителя {singer_data.get('stage_name', '')}"
        )
        
        elements = []
        
        # Титульная страница
        elements.extend(self.create_title_page(
            title="ОТЧЕТ ИСПОЛНИТЕЛЯ",
            subtitle="Анализ творческой деятельности",
            client_name=singer_data.get('stage_name', 'Исполнитель')
        ))
        
        elements.append(PageBreak())
        
        # Раздел 1: Информация об исполнителе
        elements.append(Paragraph("1. ИНФОРМАЦИЯ ОБ ИСПОЛНИТЕЛЕ", self.styles['Title-2']))
        elements.append(Spacer(1, 0.2*inch))
        
        singer_info = [
            ["Сценическое имя:", singer_data.get('stage_name', 'Не указано')],
            ["Имя пользователя:", singer_data.get('user_name', 'Не указано')],
            ["Email:", singer_data.get('email', 'Не указано')],
            ["Дата регистрации:", singer_data.get('created_at', 'Не указано')],
            ["Всего альбомов:", str(len(albums_data))],
            ["Всего треков:", str(len(songs_data))]
        ]
        
        elements.append(self.create_table(
            data=singer_info,
            headers=['Параметр', 'Значение'],
            col_widths=[3*cm, 10*cm],
            style='minimal'
        ))
        
        elements.append(Spacer(1, 0.3*inch))
        
        # Раздел 2: Альбомы
        elements.append(Paragraph("2. АЛЬБОМЫ", self.styles['Title-2']))
        elements.append(Spacer(1, 0.2*inch))
        
        if albums_data:
            albums_table_data = []
            for album in albums_data:
                # Считаем треки в альбоме
                album_songs = [s for s in songs_data if s.get('album_id') == album.get('id')]
                albums_table_data.append([
                    album.get('album_name', 'Без названия'),
                    str(len(album_songs)),
                    album.get('date_release', 'Не указана'),
                    album.get('image_url', 'Нет')[:30] + '...' if album.get('image_url') else 'Нет'
                ])
            
            elements.append(self.create_table(
                data=albums_table_data,
                headers=['Название альбома', 'Треков', 'Дата выхода', 'Обложка'],
                style='zebra'
            ))
        else:
            elements.append(Paragraph(
                "У исполнителя пока нет альбомов",
                ParagraphStyle(
                    name='NoData',
                    fontSize=14,
                    fontName=self.font_name,
                    alignment=TA_CENTER,
                    textColor=colors.gray,
                    spaceAfter=20
                )
            ))
        
        elements.append(Spacer(1, 0.3*inch))
        
        # Раздел 3: Треки
        elements.append(Paragraph("3. ТРЕКИ", self.styles['Title-2']))
        elements.append(Spacer(1, 0.2*inch))
        
        if songs_data:
            # Сортируем треки по популярности (если есть статистика)
            if listening_stats:
                # Создаем словарь прослушиваний для каждого трека
                listening_dict = {stat['song_id']: stat.get('play_count', 0) for stat in listening_stats}
                songs_data.sort(key=lambda x: listening_dict.get(x.get('id', 0), 0), reverse=True)
            
            songs_table_data = []
            for song in songs_data[:20]:  # Показываем первые 20 треков
                play_count = 0
                if listening_stats:
                    for stat in listening_stats:
                        if stat.get('song_id') == song.get('id'):
                            play_count = stat.get('play_count', 0)
                            break
                
                songs_table_data.append([
                    song.get('song_name', 'Без названия'),
                    f"{song.get('song_length', 0):.2f} сек",
                    song.get('genre_name', 'Не указан'),
                    song.get('language_name', 'Не указан'),
                    str(play_count)
                ])
            
            elements.append(self.create_table(
                data=songs_table_data,
                headers=['Название трека', 'Длительность', 'Жанр', 'Язык', 'Прослушиваний'],
                style='default'
            ))
        else:
            elements.append(Paragraph(
                "У исполнителя пока нет треков",
                self.styles['Normal-14']
            ))
        
        elements.append(Spacer(1, 0.3*inch))
        
        # Раздел 4: Статистика (если есть данные о прослушиваниях)
        if listening_stats and songs_data:
            elements.append(Paragraph("4. СТАТИСТИКА ПРОСЛУШИВАНИЙ", self.styles['Title-2']))
            elements.append(Spacer(1, 0.2*inch))
            
            # Самые популярные треки
            popular_songs = sorted(
                [(stat.get('play_count', 0), next((s for s in songs_data if s.get('id') == stat.get('song_id')), {})) 
                 for stat in listening_stats],
                key=lambda x: x[0],
                reverse=True
            )[:5]
            
            if popular_songs:
                elements.append(Paragraph("Топ-5 самых популярных треков:", self.styles['Title-3']))
                
                popular_table_data = []
                for i, (play_count, song) in enumerate(popular_songs, 1):
                    popular_table_data.append([
                        str(i),
                        song.get('song_name', 'Неизвестно'),
                        str(play_count)
                    ])
                
                elements.append(self.create_table(
                    data=popular_table_data,
                    headers=['Место', 'Название трека', 'Прослушиваний'],
                    col_widths=[1.5*cm, 10*cm, 3*cm],
                    style='minimal'
                ))
                
                elements.append(Spacer(1, 0.2*inch))
            
            # Общая статистика
            total_plays = sum(stat.get('play_count', 0) for stat in listening_stats)
            avg_plays = total_plays / max(len(listening_stats), 1)
            
            stats_info = [
                ["Всего прослушиваний:", str(total_plays)],
                ["Среднее на трек:", f"{avg_plays:.1f}"],
                ["Всего треков:", str(len(songs_data))],
                ["Треков со статистикой:", str(len(listening_stats))]
            ]
            
            elements.append(self.create_table(
                data=stats_info,
                headers=['Показатель', 'Значение'],
                col_widths=[6*cm, 4*cm],
                style='minimal'
            ))
        
        # Раздел 5: Выводы
        elements.append(Paragraph("5. АНАЛИЗ И ВЫВОДЫ", self.styles['Title-2']))
        elements.append(Spacer(1, 0.2*inch))
        
        conclusions = []
        
        if songs_data:
            # Самый длинный трек
            longest_song = max(songs_data, key=lambda x: x.get('song_length', 0))
            conclusions.append(
                f"Самый длинный трек: <b>{longest_song.get('song_name')}</b> "
                f"({longest_song.get('song_length', 0):.2f} сек)"
            )
            
            # Самый популярный жанр
            if songs_data:
                genres = [s.get('genre_name') for s in songs_data if s.get('genre_name')]
                if genres:
                    most_common_genre = Counter(genres).most_common(1)[0]
                    conclusions.append(
                        f"Преобладающий жанр: <b>{most_common_genre[0]}</b> "
                        f"({most_common_genre[1]} треков)"
                    )
        
        if listening_stats:
            most_popular_stat = max(listening_stats, key=lambda x: x.get('play_count', 0))
            most_popular_song = next((s for s in songs_data if s.get('id') == most_popular_stat.get('song_id')), {})
            conclusions.append(
                f"Самый популярный трек: <b>{most_popular_song.get('song_name', 'Неизвестно')}</b> "
                f"({most_popular_stat.get('play_count', 0)} прослушиваний)"
            )
        
        for i, conclusion in enumerate(conclusions, 1):
            elements.append(Paragraph(
                f"• {conclusion}",
                self.styles['Normal-14']
            ))
        
        elements.append(Spacer(1, 0.5*inch))
        elements.append(Paragraph(
            f"Отчет подготовлен {datetime.now().strftime('%d.%m.%Y')}",
            self.styles['Caption']
        ))
        
        doc.build(elements)
        return output_path
    
    def generate_user_report(self,
                           user_data: Dict,
                           subscription_data: Optional[Dict],
                           listening_history: List[Dict],
                           favorite_genres: List[Dict],
                           recommendations: Optional[List[Dict]] = None) -> str:
        """
        Генерация отчета пользователя
        
        Включает:
        - Информация о пользователе и подписке
        - История прослушиваний
        - Любимые жанры
        - Рекомендации
        """
        
        output_path = f"reports/user_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.pdf"
        
        doc = SimpleDocTemplate(
            output_path,
            pagesize=A4,
            rightMargin=72,
            leftMargin=72,
            topMargin=72,
            bottomMargin=72,
            title=f"Отчет пользователя {user_data.get('user_name', '')}"
        )
        
        elements = []
        
        # Титульная страница
        elements.extend(self.create_title_page(
            title="ЛИЧНЫЙ ОТЧЕТ",
            subtitle="Ваша музыкальная активность",
            client_name=user_data.get('user_name', 'Пользователь')
        ))
        
        elements.append(PageBreak())
        
        # Раздел 1: Персональная информация
        elements.append(Paragraph("1. ВАШ ПРОФИЛЬ", self.styles['Title-2']))
        elements.append(Spacer(1, 0.2*inch))
        
        profile_info = [
            ["Имя пользователя:", user_data.get('user_name', 'Не указано')],
            ["Email:", user_data.get('email', 'Не указано')],
            ["Дата регистрации:", user_data.get('created_at', 'Не указано')],
            ["Тип аккаунта:", "Слушатель"]
        ]
        
        elements.append(self.create_table(
            data=profile_info,
            headers=['Параметр', 'Значение'],
            col_widths=[4*cm, 9*cm],
            style='minimal'
        ))
        
        elements.append(Spacer(1, 0.3*inch))
        
        # Раздел 2: Подписка
        elements.append(Paragraph("2. ВАША ПОДПИСКА", self.styles['Title-2']))
        elements.append(Spacer(1, 0.2*inch))
        
        if subscription_data:
            sub_info = [
                ["Тариф:", subscription_data.get('tariff_name', 'Не указан')],
                ["Стоимость:", f"{subscription_data.get('price', 0):.2f} руб./мес"],
                ["Дата начала:", subscription_data.get('start_date', 'Не указана')],
                ["Дата окончания:", subscription_data.get('end_date', 'Не указана')],
                ["Статус:", "Активна" if subscription_data.get('is_active', False) else "Не активна"]
            ]
            
            elements.append(self.create_table(
                data=sub_info,
                headers=['Параметр', 'Значение'],
                col_widths=[4*cm, 9*cm],
                style='minimal'
            ))
            
            # Если подписка скоро истекает
            if subscription_data.get('end_date'):
                try:
                    end_date = datetime.fromisoformat(subscription_data['end_date'].replace('Z', '+00:00'))
                    days_left = (end_date - datetime.now()).days
                    if 0 < days_left <= 7:
                        elements.append(Spacer(1, 0.2*inch))
                        elements.append(Paragraph(
                            f"⚠ Ваша подписка истекает через {days_left} дней",
                            ParagraphStyle(
                                name='Warning',
                                fontSize=14,
                                fontName=self.bold_font_name,
                                alignment=TA_CENTER,
                                textColor=colors.red,
                                backColor=colors.HexColor('#ffebee'),
                                borderPadding=10
                            )
                        ))
                except:
                    pass
        else:
            elements.append(Paragraph(
                "У вас нет активной подписки",
                ParagraphStyle(
                    name='NoSubscription',
                    fontSize=14,
                    fontName=self.font_name,
                    alignment=TA_CENTER,
                    textColor=colors.gray,
                    spaceAfter=20
                )
            ))
        
        elements.append(Spacer(1, 0.3*inch))
        
        # Раздел 3: История прослушиваний
        elements.append(Paragraph("3. ИСТОРИЯ ПРОСЛУШИВАНИЙ", self.styles['Title-2']))
        elements.append(Spacer(1, 0.2*inch))
        
        if listening_history:
            # Группируем по дням
            daily_listens = {}
            for listen in listening_history[:50]:  # Последние 50 прослушиваний
                listen_date = listen.get('listen_date', '')
                if listen_date:
                    date_key = listen_date[:10]  # Берем только дату
                    daily_listens[date_key] = daily_listens.get(date_key, 0) + 1
            
            history_data = []
            for date, count in sorted(daily_listens.items(), reverse=True)[:10]:  # 10 последних дней
                history_data.append([date, str(count)])
            
            elements.append(self.create_table(
                data=history_data,
                headers=['Дата', 'Прослушиваний'],
                style='zebra'
            ))
            
            # Статистика
            total_listens = len(listening_history)
            unique_songs = len(set(l.get('song_id') for l in listening_history))
            
            elements.append(Spacer(1, 0.2*inch))
            elements.append(self.create_table(
                data=[
                    ["Всего прослушиваний:", str(total_listens)],
                    ["Уникальных треков:", str(unique_songs)],
                    ["Среднее в день:", f"{total_listens / max(len(daily_listens), 1):.1f}"]
                ],
                headers=['Показатель', 'Значение'],
                col_widths=[6*cm, 4*cm],
                style='minimal'
            ))
        else:
            elements.append(Paragraph(
                "История прослушиваний пуста",
                self.styles['Normal-14']
            ))
        
        elements.append(Spacer(1, 0.3*inch))
        
        # Раздел 4: Любимые жанры
        elements.append(Paragraph("4. ВАШИ ПРЕДПОЧТЕНИЯ", self.styles['Title-2']))
        elements.append(Spacer(1, 0.2*inch))
        
        if favorite_genres:
            # Сортируем по популярности
            favorite_genres.sort(key=lambda x: x.get('play_count', 0), reverse=True)
            
            genres_data = []
            for i, genre in enumerate(favorite_genres[:10], 1):
                play_count = genre.get('play_count', 0)
                percentage = (play_count / max(sum(g.get('play_count', 0) for g in favorite_genres), 1)) * 100
                genres_data.append([
                    str(i),
                    genre.get('genre_name', 'Неизвестно'),
                    str(play_count),
                    f"{percentage:.1f}%"
                ])
            
            elements.append(self.create_table(
                data=genres_data,
                headers=['Место', 'Жанр', 'Прослушиваний', 'Доля'],
                style='default'
            ))
            
            # Визуализация (текстовая)
            elements.append(Spacer(1, 0.2*inch))
            elements.append(Paragraph(
                f"Ваш самый любимый жанр: <b>{favorite_genres[0].get('genre_name', 'Неизвестно')}</b>",
                self.styles['Highlight']
            ))
        else:
            elements.append(Paragraph(
                "Недостаточно данных для анализа предпочтений",
                self.styles['Normal-14']
            ))
        
        elements.append(Spacer(1, 0.3*inch))
        
        # Раздел 5: Рекомендации (если есть)
        if recommendations:
            elements.append(Paragraph("5. РЕКОМЕНДАЦИИ ДЛЯ ВАС", self.styles['Title-2']))
            elements.append(Spacer(1, 0.2*inch))
            
            for i, rec in enumerate(recommendations[:5], 1):
                rec_text = f"{rec.get('song_name', 'Трек')} - {rec.get('artist_name', 'Исполнитель')}"
                if rec.get('reason'):
                    rec_text += f" ({rec.get('reason')})"
                
                elements.append(Paragraph(
                    f"{i}. {rec_text}",
                    self.styles['Normal-14']
                ))
        
        # Раздел 6: Итоги
        elements.append(Paragraph("6. ВАША МУЗЫКАЛЬНАЯ АКТИВНОСТЬ", self.styles['Title-2']))
        elements.append(Spacer(1, 0.2*inch))
        
        summary_points = []
        
        if listening_history:
            # Время прослушивания (предположим 3 минуты на трек)
            total_minutes = len(listening_history) * 3
            hours = total_minutes // 60
            minutes = total_minutes % 60
            
            summary_points.append(
                f"Вы провели в сервисе примерно <b>{hours} часов {minutes} минут</b>"
            )
        
        if favorite_genres:
            top_genres = ", ".join([g.get('genre_name') for g in favorite_genres[:3]])
            summary_points.append(
                f"Ваши любимые жанры: <b>{top_genres}</b>"
            )
        
        if subscription_data and subscription_data.get('is_active'):
            summary_points.append(
                f"Ваш тариф: <b>{subscription_data.get('tariff_name')}</b>"
            )
        
        for point in summary_points:
            elements.append(Paragraph(
                f"• {point}",
                self.styles['Normal-14']
            ))
        
        # Заключение
        elements.append(Spacer(1, 0.5*inch))
        elements.append(Paragraph(
            "Спасибо, что выбираете наш музыкальный сервис!",
            ParagraphStyle(
                name='Thanks',
                fontSize=14,
                fontName=self.bold_font_name,
                alignment=TA_CENTER,
                textColor=colors.HexColor('#2e7d32')
            )
        ))
        
        elements.append(Spacer(1, 0.2*inch))
        elements.append(Paragraph(
            f"Отчет сформирован {datetime.now().strftime('%d.%m.%Y в %H:%M')}",
            self.styles['Caption']
        ))
        
        doc.build(elements)
        return output_path
    
    def generate_custom_report(self, report_type: str, **kwargs) -> str:
        """Универсальный метод для генерации отчетов"""
        if report_type == 'admin':
            return self.generate_admin_report(**kwargs)
        elif report_type == 'singer':
            return self.generate_singer_report(**kwargs)
        elif report_type == 'user':
            return self.generate_user_report(**kwargs)
        else:
            raise ValueError(f"Неизвестный тип отчета: {report_type}")