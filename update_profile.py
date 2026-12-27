import json
from pathlib import Path

profile_path = Path("profile.json")
if not profile_path.exists():
    raise SystemExit("profile.json was not found. Run this script from the repository root.")

with profile_path.open("r", encoding="utf-8") as file:
    profile = json.load(file)

profile["resume_file"] = "resume/Shradha_Dubey_Resume.pdf"
profile["experience_summary"] = "5 years of data engineering experience"

old_summary = profile.get("summary", "")
profile["summary"] = (
    "AWS Data Engineer with 5 years of experience building cloud-based data "
    "platforms, ETL pipelines, and analytics solutions. Experienced in Python, "
    "SQL, PySpark, AWS Glue, Lambda, S3, SQS, Terraform, and CI/CD. Focused on "
    "building reliable, secure, and maintainable data systems."
)

with profile_path.open("w", encoding="utf-8") as file:
    json.dump(profile, file, indent=4, ensure_ascii=False)
    file.write("\n")

print("Updated resume_file and standardized the profile summary to 5 years.")
print("Existing skills, education, experience entries, and project records were preserved.")