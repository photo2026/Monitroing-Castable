import { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Copy, CheckCircle, ChevronRight, Globe, FileSpreadsheet, Code, Rocket } from 'lucide-react';

const steps = [
  {
    icon: FileSpreadsheet,
    title: '1. Buat Google Sheet',
    content: 'Buat spreadsheet baru di Google Drive. Tambahkan 3 sheet/tab dengan nama: Header, KPIs, Areas. Salin template data dari bagian bawah halaman ini.',
  },
  {
    icon: Code,
    title: '2. Buat Google Apps Script',
    content: 'Di Google Sheet, klik Extensions > Apps Script. Copy-paste kode Apps Script yang tersedia di bagian bawah. Deploy sebagai Web App (Execute as: Me, Access: Anyone).',
  },
  {
    icon: Globe,
    title: '3. Hubungkan ke Website',
    content: 'Copy URL Web App yang didapat setelah deploy. Edit file .env di project, isi VITE_GAS_URL dengan URL tersebut. Build ulang dan deploy ke GitHub Pages.',
  },
  {
    icon: Rocket,
    title: '4. Deploy ke GitHub Pages',
    content: 'Upload folder dist/ ke repository GitHub. Aktifkan GitHub Pages di Settings > Pages. Website akan live dalam 1-2 menit.',
  },
];

const appsScriptCode = `function doGet(e) {
  const action = e.parameter.action;
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  if (action === 'getAll') {
    const headerSheet = ss.getSheetByName('Header');
    const kpiSheet = ss.getSheetByName('KPIs');
    const areaSheet = ss.getSheetByName('Areas');

    const headerData = headerSheet.getRange(2, 1, 1, 5).getValues()[0];
    const kpiData = kpiSheet.getRange(2, 1, kpiSheet.getLastRow() - 1, 7).getValues();
    const areaData = areaSheet.getRange(2, 1, areaSheet.getLastRow() - 1, 9).getValues();

    const kpis = kpiData.map(row => ({
      id: row[0], title: row[1], value: row[2], subtitle: row[3],
      status: row[4], icon: row[5], change: row[6] || ''
    }));

    const areas = areaData.map(row => ({
      id: row[0], name: row[1], target: Number(row[2]), installed: Number(row[3]),
      percentage: Number(row[4]), status: row[5], statusLabel: row[6], description: row[7]
    }));

    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      data: {
        period: headerData[0], shift: headerData[1], shiftTime: headerData[2],
        projectStatus: headerData[3], projectStatusLabel: headerData[4],
        kpis, areas
      }
    })).setMimeType(ContentService.MimeType.JSON);
  }

  return ContentService.createTextOutput(JSON.stringify({
    success: false, error: 'Unknown action'
  })).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const action = data.action;
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  if (action === 'updateHeader') {
    const sheet = ss.getSheetByName('Header');
    const d = data.data;
    sheet.getRange(2, 1, 1, 5).setValues([[d.period, d.shift, d.shiftTime, d.projectStatus, d.projectStatusLabel]]);
    return jsonResponse({ success: true });
  }

  if (action === 'addKPI') {
    const sheet = ss.getSheetByName('KPIs');
    const d = data.data;
    const id = 'kpi-' + Date.now();
    sheet.appendRow([id, d.title, d.value, d.subtitle, d.status, d.icon, d.change || '']);
    return jsonResponse({ success: true });
  }

  if (action === 'addArea') {
    const sheet = ss.getSheetByName('Areas');
    const d = data.data;
    const id = 'area-' + Date.now();
    const pct = Math.round((d.installed / d.target) * 100);
    sheet.appendRow([id, d.name, d.target, d.installed, pct, d.status, d.statusLabel, d.description]);
    return jsonResponse({ success: true });
  }

  return jsonResponse({ success: false, error: 'Unknown action' });
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}`;

const sheetTemplate = `Sheet "Header" (Row 1 = Headers):
period | shift | shiftTime | projectStatus | projectStatusLabel
28 April 2026 | Pagi | 08:00 - 16:00 | green | ON TRACK

Sheet "KPIs" (Row 1 = Headers):
id | title | value | subtitle | status | icon | change
kpi-1 | Overall Progress | 67.2% | Plan: 65.5% | Actual: 67.2% | green | progress | +1.7%
kpi-2 | Total Tonnage | 450 / 680 | Ton Terpasang dari Target | green | weight |
kpi-3 | Safety Incident | 0 | Zero Accident - 15 Hari | green | safety |
kpi-4 | Manpower | 124 | Pekerja | Fit for Duty: 100% | green | users |

Sheet "Areas" (Row 1 = Headers):
id | name | target | installed | percentage | status | statusLabel | description
area-1 | Preheater | 250 | 180 | 72 | green | Aman | Casting di Cyclone 4
area-2 | Tertiary Air Duct | 120 | 100 | 83 | green | Aman | Proses curing
area-3 | Kiln Hood | 80 | 45 | 56 | yellow | Waspada | Pemasangan anchor
area-4 | Clinker Cooler | 230 | 125 | 54 | red | Kritis | Menunggu material SiC`;

export default function SetupPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
            <Database className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-amber-400">Setup Database (Google Sheets)</h1>
            <p className="text-sm text-muted-foreground">Panduan lengkap menghubungkan dashboard ke Google Sheets sebagai database</p>
          </div>
        </div>
      </motion.div>

      {/* Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="rounded-xl border border-border card-gradient p-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center">
                <step.icon className="w-4 h-4 text-amber-400" />
              </div>
              <h3 className="font-bold text-sm">{step.title}</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{step.content}</p>
          </motion.div>
        ))}
      </div>

      {/* Google Apps Script Code */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-xl border border-border card-gradient overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-secondary/30">
          <div className="flex items-center gap-2">
            <Code className="w-4 h-4 text-amber-400" />
            <h3 className="font-bold text-sm">Kode Google Apps Script (Copy-paste ke Apps Script)</h3>
          </div>
          <button
            onClick={() => handleCopy(appsScriptCode)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary border border-border text-xs hover:bg-secondary/80 transition-colors"
          >
            {copied ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <pre className="p-5 text-xs text-foreground/80 overflow-x-auto whitespace-pre-wrap leading-relaxed font-mono">
          {appsScriptCode}
        </pre>
      </motion.div>

      {/* Sheet Template */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-xl border border-border card-gradient overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-secondary/30">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <h3 className="font-bold text-sm">Template Struktur Google Sheet</h3>
          </div>
          <button
            onClick={() => handleCopy(sheetTemplate)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary border border-border text-xs hover:bg-secondary/80 transition-colors"
          >
            {copied ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <pre className="p-5 text-xs text-foreground/80 overflow-x-auto whitespace-pre-wrap leading-relaxed font-mono">
          {sheetTemplate}
        </pre>
      </motion.div>

      {/* Important Notes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-5"
      >
        <h3 className="font-bold text-amber-400 text-sm mb-3">Catatan Penting:</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <ChevronRight className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>Pastikan Apps Script di-deploy dengan permission &quot;Execute as: Me&quot; dan &quot;Who has access: Anyone&quot;</span>
          </li>
          <li className="flex items-start gap-2">
            <ChevronRight className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>URL Web App yang di-copy harus berakhiran <code className="px-1 py-0.5 rounded bg-secondary text-xs">/exec</code></span>
          </li>
          <li className="flex items-start gap-2">
            <ChevronRight className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>Jika mengalami CORS error, tambahkan <code className="px-1 py-0.5 rounded bg-secondary text-xs">headers: {'{'} 'Access-Control-Allow-Origin': '*' {'}'}</code> di Apps Script</span>
          </li>
          <li className="flex items-start gap-2">
            <ChevronRight className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>Setiap deploy ulang Apps Script, URL Web App akan berubah. Jangan lupa update VITE_GAS_URL.</span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
}
