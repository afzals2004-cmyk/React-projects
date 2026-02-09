# User Manual: KTB Excel Report Generator

This manual explains how to set up and use the KTB Excel Report Generator tool. This tool automates the creation of Excel reports based on a data file and a template.

## 1. Prerequisites (First Time Setup)

Before you can run the tool, you need to ensure **Python** is installed on your computer.

1.  **Check if Python is installed**:
    *   Open "Command Prompt" (type `cmd` in the Start menu).
    *   Type `python --version` and press Enter.
    *   If you see something like `Python 3.x.x`, you are good to go.
    *   If you see an error, download and install Python from [python.org](https://www.python.org/downloads/).
    *   **IMPORTANT**: During installation, check the box that says **"Add Python to PATH"**.

## 2. Folder Setup

Ensure your project folder contains the following files. These must be exact names:

| File Name | Description |
| :--- | :--- |
| `run_generator.bat` | The double-click launcher for the tool. |
| `process_ktb_data.py` | The main script code (do not rename). |
| `requirements.txt` | List of system requirements. |
| **`KTB_data_1-25.xlsx`** | **(Input)** Your source data file. Formula header should be row 4. |
| **`KTB_Template.xlsx`** | **(Input)** The Excel template with placeholders like `{{Name}}`. |
| `emblem.png` | (Optional) Image to be placed on the cover sheet. |

## 3. How to Run

1.  Open the folder containing the files.
2.  Double-click the file named **`run_generator.bat`**.
    *   *Note: If you don't see the `.bat` extension, it might just look like a script icon named `run_generator`.*
3.  A black window (terminal) will open.
    *   It will install necessary libraries automatically (first time only).
    *   It will read your data and generate reports.
    *   It will open Excel in the background to recalculate formulas.
4.  Wait until you see the message **"[SUCCESS] Script finished successfully!"**.
5.  Press any key to close the window.

## 4. Output

A new folder will be created in the same directory, named with the current timestamp:
*   Example: `output_KTB_data_1-25_(22-Dec-2025)_(11_30_00 AM)`

Inside this folder you will find:
*   Individual Excel files for each row in your data.
*   `0.data_copy.xlsx`: A summary file containing the generated data and the calculated amounts.

## 5. Troubleshooting

**"File not found" Error:**
*   Ensure `KTB_data_1-25.xlsx` and `KTB_Template.xlsx` are in the *exact same folder* as the script.
*   Check that the filenames match exactly (including spaces).

**"Excel" or "win32" Errors:**
*   This script requires Microsoft Excel to be installed on the machine to recalculate formulas.
*   Close any open Excel windows before running the script to prevent conflicts.

**Image not found warning:**
*   If `emblem.png` is missing, the script will continue but skipping the logo insertion.

**Script closes immediately:**
*   Try running it again. If it persists, open the folder, type `cmd` in the address bar, press Enter, and type `run_generator.bat` in the black window to see the error message.
