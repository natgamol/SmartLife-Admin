type Data = Record<string, unknown>;

const date = (daysAgo: number) => {
  const value = new Date();
  value.setDate(value.getDate() - daysAgo);
  return value.toISOString();
};

const users = [
  {uid: 'ui-user-01', displayName: 'สมชาย จงจอหอ', email: 'student1@example.com', disabled: false, createdAt: date(42)},
  {uid: 'ui-user-02', displayName: 'มานะ มาแล้ว', email: 'student2@example.com', disabled: false, createdAt: date(20)},
  {uid: 'ui-admin-01', displayName: 'SmartLife Admin', email: 'admin@example.com', disabled: false, createdAt: date(75)},
];

const systemStatus = [
  {id: 'firestore', name: 'Cloud Firestore', detail: 'Database query completed', latencyMs: 84},
  {id: 'functions', name: 'Cloud Functions', detail: 'Admin health function responded', latencyMs: 121},
  {id: 'ocr', name: 'Cloud Vision OCR', detail: 'Thai and English OCR available', latencyMs: 245},
  {id: 'calendar', name: 'Google Calendar Sync', detail: 'OAuth connection operational', latencyMs: 92},
];

const scanLogs = [
  {id: 'scan-01', kind: 'receipt', status: 'completed', extractedText: "OCR อ่านใบเสร็จ McDonald's สำเร็จ", createdAt: date(0)},
  {id: 'scan-02', kind: 'schedule', status: 'completed', extractedText: 'OCR อ่านตารางเรียนสำเร็จ 5 วิชา', createdAt: date(1)},
  {id: 'scan-03', kind: 'receipt', status: 'review', extractedText: 'รอตรวจสอบยอดรวมจากใบเสร็จ', createdAt: date(2)},
];

const categories = [
  {id: 'food', domain: 'expense', labelTh: 'อาหาร', labelEn: 'Food'},
  {id: 'travel', domain: 'expense', labelTh: 'เดินทาง', labelEn: 'Travel'},
  {id: 'study', domain: 'note', labelTh: 'เรียน', labelEn: 'Study'},
  {id: 'activity', domain: 'activity', labelTh: 'กิจกรรม', labelEn: 'Activity'},
];

const recommendations = [
  {id: 'ai-01', title: 'กันงบอาหารวันนี้ 120 บาท', contextSources: ['schedule', 'finance'], status: 'new'},
  {id: 'ai-02', title: 'อ่าน Linked List ก่อนควิซ', contextSources: ['schedule', 'note'], status: 'reviewed'},
  {id: 'ai-03', title: 'พักเบรก 15 นาที', contextSources: ['schedule', 'wellbeing'], status: 'new'},
];

const feedback = [
  {id: 'feedback-01', type: 'ai', status: 'new', message: 'อยากให้ AI แนะนำเวลาอ่านหนังสือได้ละเอียดขึ้น', createdAt: date(0)},
  {id: 'feedback-02', type: 'ocr', status: 'reviewing', message: 'ตารางเรียนสแกนห้อง B6501-A ผิด', createdAt: date(2)},
];

const announcements = [
  {id: 'news-01', title: 'ยินดีต้อนรับสู่ SmartLife', message: 'ระบบพร้อมสำหรับภาคการศึกษาใหม่', createdAt: date(1)},
  {id: 'news-02', title: 'ปรับปรุงระบบ OCR', message: 'รองรับตารางเรียนภาษาไทยและอังกฤษดีขึ้น', createdAt: date(7)},
];

const pageData: Record<string, Data> = {
  admin_dashboard: {counts: {users: 1248, schedules: 3926, notes: 5814, transactions: 9671, aiRecommendations: 12480}, scanLogs, systemStatus},
  admin_users: {users},
  admin_categories: {categories},
  admin_ai_knowledge: {recommendations},
  admin_ocr_logs: {scanLogs},
  admin_announcements: {announcements},
  admin_feedback: {feedback},
  admin_system_health: {systemStatus},
  admin_more: {},
};

export async function loadAdminMockPageData(page: string): Promise<Data> {
  await new Promise((resolve) => setTimeout(resolve, 180));
  return JSON.parse(JSON.stringify(pageData[page] ?? {})) as Data;
}
