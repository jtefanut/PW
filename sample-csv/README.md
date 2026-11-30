# Sample CSV Files for Eloquence Security

These CSV files are provided as sample data for testing the upload functionality in each module.

## Usage
1. Open the Eloquence Security platform
2. Navigate to any module page
3. You'll see "No data loaded" message with an upload area
4. Drag and drop or click to browse and upload the corresponding CSV file
5. Data will appear after upload

## Files by Module

| File | Module | Description |
|------|--------|-------------|
| `assets.csv` | Asset Management | 10 IT assets (servers, workstations, network, apps, domains, cloud, IoT) |
| `incidents.csv` | Incident Response | 8 security incidents with severity, status, assignment |
| `vulnerabilities.csv` | Vulnerability Management | 8 CVEs with CVSS scores and remediation status |
| `threat-intel.csv` | Threat Intelligence | 8 IOCs (IPs, domains, hashes, URLs, emails) |
| `malware.csv` | Malware Intelligence | 8 malware samples with families and verdicts |
| `phishing.csv` | Phishing & Email Security | 8 phishing emails with risk scores and SPF/DMARC |
| `siem.csv` | SIEM & Log Management | 8 security events with severity and source |
| `mitre.csv` | MITRE ATT&CK Explorer | 13 tactics/techniques with coverage and threat groups |
| `risks.csv` | Risk Management | 8 risks with probability, impact, score, status |
| `compliance.csv` | GRC & Compliance | 8 compliance controls (ISO 27001, NIS2, GDPR) |
| `assessments.csv` | Security Assessments | 8 security assessments with status and assessor |
| `awareness.csv` | Security Awareness | 6 training courses with completion rates |
| `reports.csv` | Analytics & Reporting | 8 report entries (PDF/CSV, executive/technical) |
| `admin-users.csv` | Enterprise Administration | 8 users with roles and organizations |
| `admin-audit.csv` | Enterprise Administration | 8 audit log entries |

## Note
- All files use comma-separated values with header row
- Text fields containing commas are wrapped in double quotes
- Dates use ISO 8601 format (YYYY-MM-DD or YYYY-MM-DDTHH:MM:SS)
- Boolean values use "true"/"false"
