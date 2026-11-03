Dərslik mətnlərini bura .txt fayl kimi qoyun (məs: 9-cu-sinif-cografiya.txt).
Mövzu başlığını ayrıca sətirdə "# " ilə yazın, məs:  # Litosfer və relyef
PDF-dirsə, əvvəl mətnə çevirin:  pdftotext -layout kitab.pdf kitab.txt
Sonra:  python3 supabase/build_seed.py  və yaranan supabase/knowledge_seed.sql-i SQL Editor-da işə salın.
