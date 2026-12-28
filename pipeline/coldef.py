import sys,openpyxl
sys.stdout.reconfigure(encoding='utf-8')
wb=openpyxl.load_workbook(sys.argv[1],read_only=True)
print(wb.sheetnames)
for ws in wb:
    if sys.argv[2] in ws.title:
        print('##',ws.title)
        for r in ws.iter_rows(values_only=True):
            r=[str(c) for c in r if c is not None]
            if r: print(' | '.join(r)[:160])
