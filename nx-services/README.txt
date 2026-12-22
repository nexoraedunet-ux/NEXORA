NEXORA | TRU services
Extract the nx-services folder beside index.html. Keep your original files.
Insert once immediately before </body> in index.html, after existing scripts:
<script src="./nx-services/connect.js"></script>

The script matches the English h3/h4 headings shown in your photos.
If any card is not matched, set its anchor href directly:
University Information   ./nx-services/university.html
Academic Programs        ./nx-services/programs.html
Scholarship Opportunities ./nx-services/scholarships.html
Application Management   ./nx-services/admissions.html#prepare
History                  ./nx-services/history.html
Faculties & Programs     ./nx-services/programs.html
Campus Life              Keep existing Facebook link or use ./nx-services/campus.html
Admissions               ./nx-services/admissions.html
Business                 ./nx-services/programs.html?group=business
Technology               ./nx-services/programs.html?group=technology
Engineering              ./nx-services/programs.html?group=engineering
Discover / Prepare / Apply use the finder, preparation checklist and official submission guide.
Achieve and the Student Portal button retain their existing behavior.
The scholarship cards point to the enquiry section where matched. Their original
headings and claims are not verified. Check them before publishing.
Consultation, AI and student sign-in retain existing behavior. No backend is added.
Checklist progress is temporary. No application data is sent by this package.
To undo, remove the script line. Existing homepage files remain in place.
