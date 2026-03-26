# PayrollPro - Enhanced Features Guide

## Bulk Upload with Smart Auto-Mapping

### How It Works
1. **Upload File** - Drop or select your CSV/Excel file from any HR system (Keka, GreytHR, etc.)
2. **Auto-Mapping** - System **automatically detects and maps** all columns without asking
   - If all required fields are found, skips mapping step entirely
   - Only shows mapping screen if fields are missing
3. **Review Calculated Data** - See all salary components calculated in real-time:
   - HRA (40% of Basic)
   - PF (12% of Basic)
   - ESI (0.75% of Gross)
   - Professional Tax
   - LOP Deductions (based on working days)
   - Net Salary
4. **Import** - Save employee data to the system

### Supported Column Names
The system recognizes variations of column names:
- **Employee ID**: emp_id, empid, employee_code, emp_code, id
- **Name**: employee_name, emp_name, full_name, fullname
- **Department**: dept, department_name, dept_name
- **Basic Salary**: basic, base_salary, base_pay, basic_pay
- **Allowances**: allowance, other_allowances, fixed_allowance
- **Working Days**: work_days, days_worked, present_days
- **LOP**: lop, loss_of_pay, absent_days, leave_without_pay

### Template Download
Click "Download Template" to get a sample Excel file with the correct format.

---

## Payslip Generation

### Individual Download
- Click "Download Payslip" on any employee card to generate their PDF payslip

### Bulk Download
- Click "Download All" to generate PDF payslips for all employees in the batch
- Each PDF is automatically named: `payslip_[EMP_ID]_[Month]_[Year].pdf`
- PDFs download sequentially to avoid browser issues

### Payslip Contents
Each PDF payslip includes:

**Employee Details:**
- Employee ID
- Full Name
- Department
- Designation
- PAN Number

**Earnings:**
- Basic Salary
- HRA (40% of Basic)
- Allowances
- Gross Salary (Total)

**Deductions:**
- PF (12% of Basic)
- ESI (0.75% of Gross)
- Professional Tax (Fixed amount)
- LOP Deduction (Calculated from working days)
- **Total Deductions** (Sum of all deductions - displayed in bold)

**Net Salary:** Final take-home after all deductions (displayed in highlighted box)

### Payslip Info Button
Click "Payslip Info" button to see detailed breakdown of what data is included in each payslip.

---

## Complete Workflow Example

### 1. Upload Employee Data
- Go to **Bulk Upload** page
- Download template or use your HR system export
- Upload the file
- System auto-maps columns (adjust if needed)
- Review calculated salaries
- Import employees

### 2. Create Payroll Batch
- Go to **Payroll** page
- Click "New Batch"
- Select month, year, and working days
- System creates entries for all employees

### 3. Edit LOP & Working Days
- **Option A: Manual Edit** - Adjust "Working Days" and "LOP Days" columns directly in the table
- **Option B: Bulk Upload** - Click "Bulk Upload" button to upload Excel/CSV with employee_id, working_days, and lop_days
  - System automatically updates matching employees
  - Salary recalculates instantly

### 4. Submit for Approval
- Click "Submit for Approval"
- Payroll Manager receives notification

### 5. Manager Approval
- Manager reviews payroll details
- Approves or rejects with comments

### 6. Finance Payment Processing
- Finance team sees approved batches
- Mark individual salaries as paid
- Or click "Mark All as Paid"
- Export bank transfer file

### 7. Generate Payslips
- Go to **Payslips** page
- Select approved batch
- Download individual or all payslips
- PDFs ready for email distribution

---

## Key Features

✅ Auto-calculation of all salary components
✅ Smart field mapping from any HR system
✅ Real-time salary updates when editing LOP/working days
✅ Bulk payslip generation (PDF)
✅ Bank transfer file export
✅ Complete approval workflow
✅ Department-wise reports and charts
✅ Support ticket system
✅ Audit trail of all changes

---

## Notes

- Only approved payroll batches show up in Payslips page
- Search functionality filters employees in real-time
- All monetary calculations follow Indian payroll standards
- PDFs are browser-generated (no server upload needed)
