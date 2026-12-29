import os, shutil, json, pymupdf as f
B='build'; S='src'; O='/mnt/user-data/outputs'; WP='/home/claude/wp/CRS_White_Paper_rev2027.pdf'
R='drive/Catoctin_OWN_Your_Next_Kit'
shutil.rmtree('drive',ignore_errors=True)
fb=f.open(); fb.insert_pdf(f.open(f'{O}/Catoctin_Winter_Pilot_Handouts.pdf'),from_page=2,to_page=2); fb.save(f'{B}/feedback.pdf')
plan = [
 ('00 Binder Printing', [('Complete_Binder_Print.pdf','every binder page in order, ready to print', None),
                         ('Binder_Cover.pdf','front cover for the clear sleeve', f'{B}/binder_cover.pdf'),
                         ('Binder_Spine_Inserts.pdf','spines for 1, 1.5 and 2 inch binders', f'{B}/binder_spines.pdf'),
                         ('Tab_Dividers.pdf','eight divider pages', None)]),
 ('01 Welcome & Quick Start', [('Welcome_Letter.pdf','a letter to the counseling and athletics team', f'{B}/welcome_letter.pdf'),
                         ('Counselors_Toolkit_Quick_Start.pdf','one page with the toolkit QR code', f'{B}/toolkit_quickstart.pdf'),
                         ('Binder_Contents.pdf','what is in each tab', f'{B}/contents.pdf')]),
 ('02 The Program', [('Why_CRR_Framework_in_Brief.pdf','the framework in two pages', f'{B}/why_crr.pdf'),
                     ('Impact_Day_One-Pager.pdf','what Impact Day is and how it is delivered (2 pages)', f'{S}/impactday.pdf'),
                     ('CRR_White_Paper_for_School_Leaders.pdf','the full framework, revised January 2027 (73 pages)', WP)]),
 ('03 Staff Roles', [('Counselor_One-Pager.pdf','role, support, conference questions, check-ins', f'{S}/counselor.pdf'),
                     ('High_School_Coach_One-Pager.pdf',"the coach's role", f'{S}/coach.pdf'),
                     ('Athletic_Director_One-Pager.pdf',"the AD's role", f'{S}/ad.pdf')]),
 ("04 Counselor's Toolkit", [('Counselors_Toolkit_Full.pdf','all seven sections, printed (15 pages)', f'{B}/toolkit_full.pdf')]),
 ('05 Conversation Cards', [('Conversation_Cards_School_Edition.pdf','how to use, plus 78 cut-out cards (11 pages; print on cardstock)', f'{B}/conversation_cards.pdf')]),
 ('06 Student Materials', [('Getting_Started_With_Your_Hub.pdf','open it, save it to your home screen, set it up, and how the hub works', f'{B}/hub_start.pdf'),
                           ('Student-Athlete_One-Pager.pdf',"the student's role and when to share progress", f'{S}/student.pdf')]),
 ('07 Family Materials', [('Family_One-Pager.pdf',"the family's role", f'{S}/family.pdf'),
                          ('Parent_Letter.pdf','letter to send home', f'{O}/2_Parent_Letter.pdf')]),
 ('08 Reference', [('Links_and_QR_Codes.pdf','hub, toolkit and card addresses with QR codes', f'{B}/links_qr.pdf'),
                   ('Pilot_Feedback_Form.pdf','tell us what worked', f'{B}/feedback.pdf'),
                   ('QR_Codes/','QR images for slides, emails and signs', 'QR')]),
 ('09 Brand Files', [('OWN_Your_Next_Wordmarks/','program wordmarks, navy and white', 'WM')]),
]
for folder, items in plan:
    os.makedirs(f'{R}/{folder}', exist_ok=True)
    for name, desc, src in items:
        dst=f'{R}/{folder}/{name}'
        if src=='QR':
            os.makedirs(dst); [shutil.copy(f'{B}/QR_{k}.png', f'{dst}/QR_{n}.png') for k,n in [('hub','Catoctin_Hub'),('toolkit','Counselors_Toolkit'),('deck','Conversation_Cards')]]
        elif src=='WM':
            os.makedirs(dst); [shutil.copy(f'{O}/own-your-next/{x}', dst) for x in os.listdir(f'{O}/own-your-next') if x.endswith('.png')]
        elif src: shutil.copy(src, dst)
td=f.open(); [td.insert_pdf(f.open(f'{B}/tab{i}.pdf')) for i in range(1,9)]; td.save(f'{R}/00 Binder Printing/Tab_Dividers.pdf')
order=[f'{B}/binder_cover.pdf',f'{B}/contents.pdf',
 f'{B}/tab1.pdf',f'{B}/welcome_letter.pdf',f'{B}/toolkit_quickstart.pdf',
 f'{B}/tab2.pdf',f'{B}/why_crr.pdf',f'{S}/impactday.pdf',
 f'{B}/tab3.pdf',f'{S}/counselor.pdf',f'{S}/coach.pdf',f'{S}/ad.pdf',
 f'{B}/tab4.pdf',f'{B}/toolkit_full.pdf',
 f'{B}/tab5.pdf',f'{B}/conversation_cards.pdf',
 f'{B}/tab6.pdf',f'{B}/hub_start.pdf',f'{S}/student.pdf',
 f'{B}/tab7.pdf',f'{S}/family.pdf',f'{O}/2_Parent_Letter.pdf',
 f'{B}/tab8.pdf',f'{B}/links_qr.pdf',f'{B}/feedback.pdf']
cb=f.open(); [cb.insert_pdf(f.open(p)) for p in order]; cb.save(f'{R}/00 Binder Printing/Complete_Binder_Print.pdf')
print('binder pages',len(cb))
json.dump([(folder,[(n,d) for n,d,_ in items]) for folder,items in plan],open('drive_index.json','w'))
