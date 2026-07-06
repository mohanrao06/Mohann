from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib import colors
from datetime import datetime

# Create PDF
pdf_file = "Resume.pdf"
doc = SimpleDocTemplate(pdf_file, pagesize=letter)
story = []

styles = getSampleStyleSheet()

# Title Style
title_style = ParagraphStyle(
    'CustomTitle',
    parent=styles['Heading1'],
    fontSize=24,
    textColor=colors.HexColor('#09090B'),
    spaceAfter=6,
    alignment=1
)

# Subtitle style
subtitle_style = ParagraphStyle(
    'CustomSubtitle',
    parent=styles['Normal'],
    fontSize=10,
    textColor=colors.HexColor('#666'),
    alignment=1,
    spaceAfter=12
)

# Section header
section_style = ParagraphStyle(
    'SectionHeader',
    parent=styles['Heading2'],
    fontSize=12,
    textColor=colors.HexColor('#09090B'),
    spaceAfter=6,
    spaceBefore=12,
    borderColor=colors.HexColor('#09090B'),
    borderWidth=0.5,
    borderPadding=4
)

# Add content
story.append(Paragraph("Gedala Mohan Rao", title_style))
story.append(Paragraph("Full Stack MERN Developer · Machine Learning Engineer · Data Scientist", subtitle_style))
story.append(Paragraph("📧 gedala.mohanrao06@gmail.com | 📱 +91 7815040181 | 📍 Odisha, India", subtitle_style))
story.append(Spacer(1, 0.2*inch))

# Professional Summary
story.append(Paragraph("PROFESSIONAL SUMMARY", section_style))
story.append(Paragraph(
    "B.Tech Computer Science student (CGPA: 8.1) at Lovely Professional University focused on Full Stack Development, "
    "Data Structures & Algorithms, Machine Learning, and Data Science. Passionate about building scalable systems with "
    "clean architecture and thoughtful user experiences.",
    styles['Normal']
))
story.append(Spacer(1, 0.15*inch))

# Education
story.append(Paragraph("EDUCATION", section_style))
story.append(Paragraph(
    "<b>B.Tech in Computer Science</b><br/>Lovely Professional University, Phagwara, Punjab<br/>2022 — 2026 | CGPA: 8.1/10",
    styles['Normal']
))
story.append(Spacer(1, 0.15*inch))

# Technical Skills
story.append(Paragraph("TECHNICAL SKILLS", section_style))
story.append(Paragraph(
    "<b>Frontend:</b> React, Tailwind CSS, Framer Motion<br/>"
    "<b>Backend:</b> Node.js, Express, MongoDB<br/>"
    "<b>Languages:</b> JavaScript, Python, Java, C++<br/>"
    "<b>Tools:</b> Git, VS Code, Vite, Docker",
    styles['Normal']
))
story.append(Spacer(1, 0.15*inch))

# Experience/Projects
story.append(Paragraph("KEY PROJECTS", section_style))
story.append(Paragraph(
    "<b>Full Stack Portfolio Website</b><br/>"
    "Built a responsive portfolio using React, Tailwind CSS, and Framer Motion with animations and smooth interactions",
    styles['Normal']
))
story.append(Spacer(1, 0.1*inch))
story.append(Paragraph(
    "<b>Data Science & Machine Learning</b><br/>"
    "Worked on multiple ML projects involving data analysis, feature engineering, and model optimization",
    styles['Normal']
))
story.append(Spacer(1, 0.15*inch))

# Achievements
story.append(Paragraph("ACHIEVEMENTS", section_style))
story.append(Paragraph(
    "• 600+ problems solved on DSA platforms<br/>"
    "• Multiple ML and Data Science projects completed<br/>"
    "• Strong focus on clean code and best practices",
    styles['Normal']
))
story.append(Spacer(1, 0.2*inch))

# Footer
story.append(Paragraph(
    f"<i>Generated on {datetime.now().strftime('%B %d, %Y')}</i>",
    ParagraphStyle('Footer', parent=styles['Normal'], fontSize=8, textColor=colors.grey)
))

# Build PDF
doc.build(story)
print(f"✅ Resume created successfully: {pdf_file}")
