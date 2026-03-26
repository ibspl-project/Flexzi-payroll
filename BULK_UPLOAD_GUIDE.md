# Bulk Upload Payroll Guide

## Overview
The Bulk Upload feature allows you to upload employee salary data via CSV/Excel, edit working days and LOP in an Excel-like interface, and generate payslips instantly.

## How It Works

### 1. Click "Bulk Upload" Button
- Located in the Payroll page header
- Available anytime (no need to create a batch first)

### 2. Upload Your CSV/Excel File
The system automatically detects these column names (case-insensitive):

**Required Columns:**
- Employee ID: `employee_id`, `emp_id`, `empid`, `EmployeeID`
- Name: `name`, `employee_name`, `Name`
- Department: `department`, `dept`, `Department`
- Basic Salary: `basic_salary`, `basic`, `Basic`

**Optional Columns:**
- Allowances: `allowances`, `Allowances` (defaults to 0)
- Working Days: `working_days`, `work_days` (defaults to batch working days)
- LOP Days: `lop_days`, `lop`, `LOP` (defaults to 0)

### 3. View Excel-Like Grid
After upload, you'll see:
- All employee data in a spreadsheet-style table
- **Editable columns:** Working Days and LOP (highlighted in teal)
- **Read-only columns:** Employee info, Basic, Allowances
- **Auto-calculated columns:** Gross Salary, Deductions, Net Salary

### 4. Edit Working Days & LOP
- Click any cell in the Working Days or LOP columns
- Type new value
- Salary calculations update **instantly**
- Shows:
  - Gross Salary
  - Total Deductions (PF + ESI + Professional Tax + LOP Deduction)
  - Net Salary

### 5. Set Batch Details
Before generating payslips:
- Select Month
- Select Year
- Set Total Working Days for the batch

### 6. Generate Payslips
Click "Generate Payslips" button:
- Creates a new payroll batch
- Generates entries for all employees
- Calculates all salary components
- Redirects to the new batch view
- Payslips are ready for approval!

## Example CSV Format

```csv
employee_id,name,department,basic_salary,allowances,working_days,lop_days
EMP001,John Doe,Engineering,50000,10000,22,0
EMP002,Jane Smith,Marketing,45000,8000,20,2
EMP003,Bob Johnson,Sales,40000,7000,22,1
```

## Key Features

✅ **Auto-detection** - Recognizes multiple column name variations
✅ **Excel-like editing** - Familiar spreadsheet interface
✅ **Real-time calculations** - Instant salary updates as you type
✅ **Visual highlights** - Editable columns highlighted in teal
✅ **Error-free** - All required fields validated
✅ **Batch creation** - Creates complete payroll batch in one click

## Salary Calculations

The system automatically calculates:

**Earnings:**
- Basic Salary (from CSV)
- HRA (40% of Basic)
- Allowances (from CSV)
- **Gross Salary** = Basic + HRA + Allowances

**Deductions:**
- PF (12% of Basic)
- ESI (0.75% of Gross, if Gross < ₹21,000)
- Professional Tax (Fixed based on gross)
- LOP Deduction = (Gross / Working Days) × LOP Days
- **Total Deductions** = PF + ESI + PT + LOP

**Net Salary** = Gross Salary - Total Deductions

## Tips

1. **Prepare Your CSV:**
   - Include all required columns
   - Use standard column names for auto-detection
   - Ensure employee IDs are unique

2. **Review Before Generating:**
   - Check all working days are correct
   - Verify LOP days for each employee
   - Watch the net salary calculations

3. **After Generation:**
   - Review the created batch
   - Submit for manager approval
   - Download payslips when approved

## Workflow Comparison

### Traditional Method:
1. Create batch manually
2. System creates entries for all employees
3. Edit working days & LOP one by one
4. Submit for approval
5. Generate payslips

### Bulk Upload Method:
1. Upload CSV with employee data
2. Edit working days & LOP in Excel grid (all at once!)
3. Click "Generate Payslips"
4. Done! Batch created with all data

**Time Saved:** 80% faster for batches with 50+ employees!

## Common Use Cases

### Monthly Payroll
Upload full employee list with attendance data → Generate → Approve → Download

### Mid-Month Adjustments
Upload specific employees with updated working days → Generate → Process

### New Joiners
Add new employees to CSV → Upload → Generate payslips

### Bulk Corrections
Upload corrected data → Old batch remains → New batch with fixes

## Supported File Formats
- CSV (.csv)
- Excel 2007+ (.xlsx)
- Excel 97-2003 (.xls)

## Important Notes

⚠️ **Employee IDs must match existing employees in the database**
⚠️ **Working Days cannot exceed Total Working Days in batch settings**
⚠️ **LOP Days cannot exceed Working Days**
⚠️ **All monetary values must be positive numbers**

## Questions?

**Q: Can I update an existing batch?**
A: No, bulk upload creates a new batch. To update existing batch, use the inline editing in the Payroll page.

**Q: What if column names don't match?**
A: The system tries multiple variations. If it fails, rename columns in your CSV to standard names.

**Q: Can I download the generated payslips?**
A: Yes! After generation, go to Payslips page → Select your batch → Download individual or bulk PDFs.

**Q: What happens if I have duplicate employee IDs?**
A: Only the first occurrence will be processed. Ensure unique employee IDs.
