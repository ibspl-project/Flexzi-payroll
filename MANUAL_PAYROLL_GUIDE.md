# Manual Payroll Entry Guide

## Overview

The Manual Payroll Entry feature allows administrators to manually enter salary components for employees. The system automatically calculates all deductions, employer contributions, and final CTC based on predefined formulas.

## Access

Navigate to: **Payroll Module → Manual Payroll Entry**

## Features

### 1. Automatic Calculations

All calculated fields update automatically as you enter salary components:

#### Earned Salary Calculations

**Gross Salary Formula:**
```
Gross Salary = Basic & DA + HRA + Bonus + Other Allowance + Arrears
```

#### Employee Deductions

1. **Employee PF** (Auto-calculated)
   - Formula: `12% of Basic & DA`
   - Example: If Basic & DA = ₹10,000, then Employee PF = ₹1,200

2. **Employee ESI** (Auto-calculated)
   - Formula: `0.75% of Gross Salary`
   - Condition: Only applied if Gross Salary ≤ ₹21,000
   - Example: If Gross = ₹20,000, then Employee ESI = ₹150

3. **PT - Professional Tax** (Auto-calculated)
   - Formula: `₹150 if Gross Salary > ₹10,000, otherwise ₹0`
   - Example: If Gross = ₹15,000, then PT = ₹150

4. **Mediclaim** (Manual Entry)
   - Default: ₹0
   - Enter manually if applicable

5. **LWF - Labour Welfare Fund** (Manual Entry)
   - Default: ₹0
   - Enter manually if applicable

**Total Deduction Formula:**
```
Total Deduction = Employee PF + Employee ESI + PT + Mediclaim + LWF
```

#### Net Salary

**Net Salary Formula:**
```
Net Salary = Gross Salary − Total Deduction
```

#### Employer Contribution

1. **Employer PF** (Auto-calculated)
   - Formula: `13% of Basic & DA`
   - Example: If Basic & DA = ₹10,000, then Employer PF = ₹1,300

2. **Employer ESI** (Auto-calculated)
   - Formula: `3.25% of Gross Salary`
   - Condition: Only applied if Gross Salary ≤ ₹21,000
   - Example: If Gross = ₹20,000, then Employer ESI = ₹650

3. **Employer Mediclaim** (Manual Entry)
   - Default: ₹0
   - Enter manually if applicable

4. **Employer LWF** (Manual Entry)
   - Default: ₹0
   - Enter manually if applicable

**Total Employer Contribution Formula:**
```
Total Employer Contribution = Employer PF + Employer ESI + Employer Mediclaim + Employer LWF
```

#### Final CTC

**CTC Formula:**
```
CTC = Gross Salary + Total Employer Contribution
```

### 2. Column Structure

The table displays columns in the following order:

| Category | Columns |
|----------|---------|
| **Employee Info** | Employee ID, Employee Name |
| **Earnings** (Blue Background) | Basic & DA, HRA, Bonus, Other Allowance, Arrears |
| **Gross** (Green Background) | Gross Salary |
| **Employee Deductions** (Red Background) | Employee PF, Employee ESI, PT, Mediclaim, LWF |
| **Total Deduction** (Dark Red) | Total Deduction |
| **Net Salary** (Dark Green) | Net Salary |
| **Employer Contribution** (Yellow Background) | PF 13%, ESI 3.25%, Mediclaim, LWF |
| **Total Employer** (Dark Yellow) | Total Employer Contribution |
| **CTC** (Purple Background) | CTC |
| **Actions** | Delete Button |

### 3. How to Use

#### Step 1: Select Month and Year
- Choose the payroll month from the dropdown
- Enter the payroll year
- This will be applied to all entries in the current session

#### Step 2: Add Employee Entries
1. Click **"Add Employee Entry"** button
2. A new row will appear in the table
3. Select an employee from the Employee ID dropdown
4. The Employee Name will auto-fill

#### Step 3: Enter Salary Components
Enter the following manually (all amounts in ₹):
- **Basic & DA**: Base salary + Dearness Allowance
- **HRA**: House Rent Allowance
- **Bonus**: Any bonus amount
- **Other Allowance**: Additional allowances
- **Arrears**: Any pending payments
- **Mediclaim**: Employee mediclaim deduction (if applicable)
- **LWF**: Labour Welfare Fund employee contribution (if applicable)
- **Employer Mediclaim**: Employer mediclaim contribution (if applicable)
- **Employer LWF**: Employer LWF contribution (if applicable)

#### Step 4: Review Calculations
- All calculated fields will update automatically
- Verify:
  - Gross Salary
  - Employee PF (12% of Basic & DA)
  - Employee ESI (0.75% of Gross if ≤ ₹21,000)
  - PT (₹150 if Gross > ₹10,000)
  - Total Deduction
  - Net Salary
  - Employer PF (13% of Basic & DA)
  - Employer ESI (3.25% of Gross if ≤ ₹21,000)
  - Total Employer Contribution
  - CTC

#### Step 5: Add More Entries
- Click **"Add Employee Entry"** again to add more employees
- Repeat steps 2-4 for each employee

#### Step 6: Remove Entries (Optional)
- Click the trash icon in the Actions column to remove an entry
- Confirm the deletion

#### Step 7: Save
- Click **"Save Payroll Entries"** button at the bottom
- All entries will be saved to the database
- Status will be set to "Pending Approval"

## Integration with Other Modules

### Payroll List
All saved manual payroll entries appear in the main Payroll list alongside bulk-uploaded payrolls.

### Payslip Generator
The Payslip Generator can access manual payroll data to generate payslips for employees with manual entries.

### Generated Payslips
Generated payslips follow the same FLEXZO template used throughout the system, ensuring consistency.

## Important Notes

1. **Auto-fill**: When you select an Employee ID, the Employee Name automatically populates

2. **Real-time Calculations**: All calculated fields update instantly as you enter values

3. **ESI Threshold**: ESI is only calculated if Gross Salary ≤ ₹21,000

4. **PT Threshold**: PT is ₹150 only if Gross Salary > ₹10,000

5. **Validation**: The system validates that all entries have a selected employee before saving

6. **Status**: All saved entries have status "Pending Approval" by default

7. **Month/Year**: Selected month and year applies to all entries in the current session

## Calculation Examples

### Example 1: Employee with Gross ≤ ₹21,000

**Input:**
- Basic & DA: ₹12,000
- HRA: ₹4,000
- Bonus: ₹2,000
- Other Allowance: ₹1,500
- Arrears: ₹500
- Mediclaim: ₹500
- LWF: ₹0

**Calculated:**
- Gross Salary: ₹20,000
- Employee PF: ₹1,440 (12% of ₹12,000)
- Employee ESI: ₹150 (0.75% of ₹20,000)
- PT: ₹150 (Gross > ₹10,000)
- Total Deduction: ₹2,240
- Net Salary: ₹17,760
- Employer PF: ₹1,560 (13% of ₹12,000)
- Employer ESI: ₹650 (3.25% of ₹20,000)
- Total Employer Contribution: ₹2,210
- CTC: ₹22,210

### Example 2: Employee with Gross > ₹21,000

**Input:**
- Basic & DA: ₹15,000
- HRA: ₹6,000
- Bonus: ₹3,000
- Other Allowance: ₹2,000
- Arrears: ₹0
- Mediclaim: ₹0
- LWF: ₹0

**Calculated:**
- Gross Salary: ₹26,000
- Employee PF: ₹1,800 (12% of ₹15,000)
- Employee ESI: ₹0 (Gross > ₹21,000, ESI not applicable)
- PT: ₹150 (Gross > ₹10,000)
- Total Deduction: ₹1,950
- Net Salary: ₹24,050
- Employer PF: ₹1,950 (13% of ₹15,000)
- Employer ESI: ₹0 (Gross > ₹21,000, ESI not applicable)
- Total Employer Contribution: ₹1,950
- CTC: ₹27,950

## Database Schema

Manual payroll entries are stored in the `manual_payroll_entries` table with the following structure:

```sql
- id (UUID)
- employee_id (Text, FK to employees)
- employee_name (Text)
- month (Text)
- year (Integer)
- basic_da (Decimal)
- hra (Decimal)
- bonus (Decimal)
- other_allowance (Decimal)
- arrears (Decimal)
- gross_salary (Decimal)
- employee_pf (Decimal)
- employee_esi (Decimal)
- pt (Decimal)
- mediclaim (Decimal)
- lwf (Decimal)
- total_deduction (Decimal)
- net_salary (Decimal)
- employer_pf (Decimal)
- employer_esi (Decimal)
- employer_mediclaim (Decimal)
- employer_lwf (Decimal)
- total_employer_contribution (Decimal)
- ctc (Decimal)
- status (Text)
- created_at (Timestamp)
- updated_at (Timestamp)
- created_by (UUID, FK to auth.users)
```

## Support

For any issues or questions regarding Manual Payroll Entry, please contact the support team through the Support page in the application.
