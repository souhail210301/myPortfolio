import os
import shutil
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, KeepTogether
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT, TA_JUSTIFY
from reportlab.pdfgen import canvas
import pypdf

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            # 1-page check: if multiple pages, we want to know
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

def generate_cv(output_path):
    # Page setup: Standard Letter with 0.45-inch (32.4pt) margins for max readability & single page fit
    margin = 32.4
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        leftMargin=margin,
        rightMargin=margin,
        topMargin=margin,
        bottomMargin=margin
    )

    styles = getSampleStyleSheet()

    # Colors
    c_primary = colors.HexColor('#0F172A')    # Slate 900
    c_accent = colors.HexColor('#0284C7')     # Sky 600
    c_body = colors.HexColor('#334155')       # Slate 700
    c_muted = colors.HexColor('#64748B')      # Slate 500
    c_line = colors.HexColor('#CBD5E1')       # Slate 300

    # Custom Paragraph Styles
    style_name = ParagraphStyle(
        'Name',
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=c_primary,
        alignment=TA_CENTER
    )

    style_title = ParagraphStyle(
        'Title',
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=c_accent,
        alignment=TA_CENTER
    )

    style_contact = ParagraphStyle(
        'Contact',
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=c_muted,
        alignment=TA_CENTER
    )

    style_section = ParagraphStyle(
        'SectionHeader',
        fontName='Helvetica-Bold',
        fontSize=10.5,
        leading=13,
        textColor=c_primary,
        spaceBefore=7,
        spaceAfter=2,
        textTransform='uppercase'
    )

    style_body = ParagraphStyle(
        'Body',
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        textColor=c_body,
        alignment=TA_JUSTIFY
    )

    style_entry_title = ParagraphStyle(
        'EntryTitle',
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=12,
        textColor=c_primary
    )

    style_entry_subtitle = ParagraphStyle(
        'EntrySubtitle',
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11.5,
        textColor=c_accent
    )

    style_date = ParagraphStyle(
        'Date',
        fontName='Helvetica',
        fontSize=8,
        leading=11.5,
        textColor=c_muted,
        alignment=TA_RIGHT
    )

    style_bullet = ParagraphStyle(
        'Bullet',
        fontName='Helvetica',
        fontSize=8.3,
        leading=11.2,
        textColor=c_body,
        leftIndent=11,
        firstLineIndent=-11,
        spaceBefore=1.5
    )

    style_skill_cat = ParagraphStyle(
        'SkillCat',
        fontName='Helvetica-Bold',
        fontSize=8.3,
        leading=11.5,
        textColor=c_primary
    )

    style_skill_val = ParagraphStyle(
        'SkillVal',
        fontName='Helvetica',
        fontSize=8.3,
        leading=11.5,
        textColor=c_body
    )

    story = []

    # 1. HEADER (No photo for 100% ATS safety & EEOC compliance)
    story.append(Paragraph("ABDENNEBI SOUHAIL", style_name))
    story.append(Spacer(1, 2))
    story.append(Paragraph("Software Engineer | Full-Stack Developer", style_title))
    story.append(Spacer(1, 3))
    
    contact_text = (
        "+216 25 999 688  •  "
        "<a href='mailto:souhailabdennebi2@gmail.com' color='#0284C7'>souhailabdennebi2@gmail.com</a>  •  "
        "Tunisia  •  "
        "<a href='https://github.com/souhail210301' color='#0284C7'>github.com/souhail210301</a>  •  "
        "<a href='https://linkedin.com/in/souhail-abdennebi856541229' color='#0284C7'>linkedin.com/in/souhail-abdennebi856541229</a>"
    )
    story.append(Paragraph(contact_text, style_contact))
    story.append(Spacer(1, 5))
    story.append(HRFlowable(width="100%", thickness=0.75, color=c_line, spaceBefore=0, spaceAfter=4))

    # 2. ABOUT ME
    story.append(Paragraph("ABOUT ME", style_section))
    story.append(HRFlowable(width="100%", thickness=0.5, color=c_accent, spaceBefore=0, spaceAfter=4))
    about_text = (
        "Graduated Software Engineer (ESPRIT) with a Licence in Software Development (ISET Nabeul) and hands-on full-stack "
        "engineering experience from Orange Developer Center and production-grade projects. Specializes in scalable web applications "
        "with Angular, React, NestJS, Spring Boot, microservices architecture, and DevOps automation (Docker, Jenkins, CI/CD). "
        "Available immediately for Full-Time Software Engineering and Full-Stack positions worldwide."
    )
    story.append(Paragraph(about_text, style_body))
    story.append(Spacer(1, 3))

    # 3. EDUCATION
    story.append(Paragraph("EDUCATION", style_section))
    story.append(HRFlowable(width="100%", thickness=0.5, color=c_accent, spaceBefore=0, spaceAfter=4))

    # Education Entry 1: ESPRIT
    edu1_left = [
        Paragraph("<b>ESPRIT</b> – École Supérieure Privée d'Ingénierie et de Technologies", style_entry_title),
        Paragraph("Diplôme National d'Ingénieur en Génie Logiciel (Software Engineering Degree)", style_entry_subtitle)
    ]
    edu1_right = Paragraph("Graduated Software Engineer", style_date)
    t_edu1 = Table([[edu1_left, edu1_right]], colWidths=[420, 127])
    t_edu1.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ]))
    story.append(t_edu1)

    # Education Entry 2: ISET
    edu2_left = [
        Paragraph("<b>ISET Nabeul</b> – Institut Supérieur des Études Technologiques de Nabeul", style_entry_title),
        Paragraph("Licence in Software Development", style_entry_subtitle)
    ]
    edu2_right = Paragraph("2020 – 2023", style_date)
    t_edu2 = Table([[edu2_left, edu2_right]], colWidths=[420, 127])
    t_edu2.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ]))
    story.append(t_edu2)
    story.append(Spacer(1, 3))

    # 4. WORK EXPERIENCE
    story.append(Paragraph("WORK EXPERIENCE", style_section))
    story.append(HRFlowable(width="100%", thickness=0.5, color=c_accent, spaceBefore=0, spaceAfter=4))

    exp_left = [
        Paragraph("<b>Orange Developer Center (ODC)</b> – Tunisia", style_entry_title),
        Paragraph("Learning Management System Platform Developer (Full-Stack Intern)", style_entry_subtitle)
    ]
    exp_right = Paragraph("Aug 2025 – Sep 2025", style_date)
    t_exp = Table([[exp_left, exp_right]], colWidths=[420, 127])
    t_exp.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ]))
    story.append(t_exp)

    bullets = [
        "• <b>Frontend Architecture:</b> Built the frontend of a multi-country Learning Management System serving <b>32 countries</b> using <b>Angular 16.2</b> and Boosted (Orange Design System), ensuring accessibility and responsive UI.",
        "• <b>RESTful APIs & Security:</b> Engineered scalable RESTful APIs with <b>NestJS 11</b> and <b>MongoDB Atlas</b>, incorporating <b>JWT</b> authentication and Role-Based Access Control (RBAC) across 4 user roles.",
        "• <b>AI Integration:</b> Integrated context-aware chatbot (<b>OpenAI GPT-4</b> / <b>Groq Llama 70B</b>), automated skill extraction from course descriptions, and AI-powered quiz/guide generation.",
        "• <b>Automation & Sync:</b> Designed a QR-code attendance verification system and automated curriculum synchronization via <b>GitHub Raw API</b> & js-yaml parsing YAML manifests.",
        "• <b>DevOps & Deployment:</b> Automated transactional email notifications with <b>Brevo</b>; established CI/CD deployment pipelines to <b>Vercel</b> with production environment configurations."
    ]
    for b in bullets:
        story.append(Paragraph(b, style_bullet))
    story.append(Spacer(1, 3))

    # 5. PROJECTS (ATS Fix: Project Title first, followed by clean tech stack and bullets)
    story.append(Paragraph("KEY ENGINEERING PROJECTS", style_section))
    story.append(HRFlowable(width="100%", thickness=0.5, color=c_accent, spaceBefore=0, spaceAfter=4))

    # Project 1: Planify
    p1_left = [
        Paragraph("<b>Planify – Intelligent Project Management Platform</b>", style_entry_title),
        Paragraph("React, Tailwind CSS, Node.js, Express, MongoDB, Python, TensorFlow, Docker Compose", style_entry_subtitle)
    ]
    p1_right = Paragraph("Full-Stack Project", style_date)
    t_p1 = Table([[p1_left, p1_right]], colWidths=[420, 127])
    t_p1.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ]))
    story.append(t_p1)

    p1_bullets = [
        "• Engineered full-stack management portal with deadline forecasting, Kanban tracking, and real-time task status updates.",
        "• Developed secure Node.js/Express backend with JWT authentication, OAuth 2.0 integration, and granular role permissions.",
        "• Created a dedicated Python/TensorFlow microservice predicting task completion times; containerized via Docker Compose."
    ]
    for b in p1_bullets:
        story.append(Paragraph(b, style_bullet))

    # Project 2: Kaddem & Hotel Microservices (Brief highlight to maximize keywords)
    p2_left = [
        Paragraph("<b>Hotel Management Microservices & Kaddem Platform</b>", style_entry_title),
        Paragraph("Java Spring Boot, Netflix Eureka, Spring Cloud Gateway, Angular, Docker, Jenkins CI/CD", style_entry_subtitle)
    ]
    p2_right = Paragraph("Distributed Systems", style_date)
    t_p2 = Table([[p2_left, p2_right]], colWidths=[420, 127])
    t_p2.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ]))
    story.append(t_p2)
    p2_bullets = [
        "• Built distributed microservices architecture using Spring Boot with Netflix Eureka discovery and Spring Cloud Gateway routing.",
        "• Automated containerization with Docker and established automated continuous integration and testing via Jenkins pipelines."
    ]
    for b in p2_bullets:
        story.append(Paragraph(b, style_bullet))
    story.append(Spacer(1, 3))

    # 6. SKILLS (ATS Fix: Clean Categorized 2-Column Table, easily parsed top-to-bottom and left-to-right)
    story.append(Paragraph("TECHNICAL SKILLS", style_section))
    story.append(HRFlowable(width="100%", thickness=0.5, color=c_accent, spaceBefore=0, spaceAfter=4))

    skills_data = [
        [
            Paragraph("<b>Frontend:</b>", style_skill_cat),
            Paragraph("Angular (16+), React, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Boosted, RxJS, Chart.js", style_skill_val)
        ],
        [
            Paragraph("<b>Backend:</b>", style_skill_cat),
            Paragraph("Spring Boot (Data JPA, WebFlux, Cloud), NestJS, Node.js, Express.js, PHP, Python, RESTful APIs", style_skill_val)
        ],
        [
            Paragraph("<b>Databases & Security:</b>", style_skill_cat),
            Paragraph("MongoDB Atlas, MySQL, H2; JWT, OAuth 2.0, Passport.js, bcrypt, Role-Based Access Control (RBAC)", style_skill_val)
        ],
        [
            Paragraph("<b>AI Integration:</b>", style_skill_cat),
            Paragraph("OpenAI GPT-4, Groq (Llama 70B), SambaNova Cloud, NVIDIA NIM, Transformers.js, TensorFlow", style_skill_val)
        ],
        [
            Paragraph("<b>DevOps & Tools:</b>", style_skill_cat),
            Paragraph("Docker, Docker Compose, Jenkins CI/CD, Microsoft Azure, Git, GitHub Actions, SonarQube, Nexus, Postman, Vercel", style_skill_val)
        ],
        [
            Paragraph("<b>Architecture:</b>", style_skill_cat),
            Paragraph("Microservices Architecture, API Gateway, Eureka Service Discovery, Event-Driven Design, Agile/Scrum", style_skill_val)
        ]
    ]

    t_skills = Table(skills_data, colWidths=[120, 427])
    t_skills.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 1),
        ('BOTTOMPADDING', (0,0), (-1,-1), 1.5),
    ]))
    story.append(t_skills)
    story.append(Spacer(1, 3))

    # 7. LANGUAGES
    story.append(Paragraph("LANGUAGES", style_section))
    story.append(HRFlowable(width="100%", thickness=0.5, color=c_accent, spaceBefore=0, spaceAfter=3))
    lang_text = "<b>Arabic:</b> Native  •  <b>French:</b> Fluent / Bilingual  •  <b>English:</b> Professional Working Proficiency"
    story.append(Paragraph(lang_text, style_body))

    # Build PDF
    doc.build(story)

if __name__ == '__main__':
    orig_path = r'public/assets/Abdennebi_Souhail_CV.pdf'
    backup_path = r'public/assets/Abdennebi_Souhail_CV_original.pdf'
    
    # Backup original if not already backed up
    if not os.path.exists(backup_path) and os.path.exists(orig_path):
        shutil.copyfile(orig_path, backup_path)
        print(f"Backed up original CV to {backup_path}")

    # Generate new CV
    generate_cv(orig_path)
    print(f"Generated new ATS CV at {orig_path}")

    # Verify Page count
    reader = pypdf.PdfReader(orig_path)
    print(f"Total Page Count: {len(reader.pages)}")
    assert len(reader.pages) == 1, f"Expected 1 page, got {len(reader.pages)}"
    print("Page check PASSED: Exactly 1 page.")
