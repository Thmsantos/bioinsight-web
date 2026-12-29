import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Download, Trash2, KeyRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import { reportService } from '@/services/reportService';
import type { Insight, UserWithoutPassword } from '@/types';
import { storage } from '@/utils/storage';
import { useLanguage } from '@/context/LanguageContext';

export function Profile() {
  const { t } = useLanguage();
  const [reports, setReports] = useState<Insight[]>([]);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState<string | null>(null);
  const user = storage.get<UserWithoutPassword>('user');

  async function handleDeleteReport(id: string) {
    try {
      setIsDeleting(id);
      await reportService.deleteReport(id);
      setReports((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      console.error('Failed to delete report:', error);
    } finally {
      setIsDeleting(null);
    }
  }

  async function handleDownloadReport(filename: string) {
    try {
      setIsDownloading(filename);
      await reportService.downloadReport(filename);
    } catch (error) {
      console.error('Failed to download report:', error);
    } finally {
      setIsDownloading(null);
    }
  }

  useEffect(() => {
    let isMounted = true;

    const loadReports = async () => {
      try {
        const data = await reportService.getInsights();
        if (!isMounted) return;
        setReports(data);
      } catch (error) {
        if (isMounted) console.error('Failed to load insights:', error);
      }
    };

    loadReports();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div data-testid="profile-page" className="max-w-5xl space-y-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900">
        {t.myProfile}
      </h1>

      <Card data-testid="user-info-card">
        <h2 className="mb-4 text-base font-semibold text-slate-800">
          {t.userInfo}
        </h2>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Input
              id="name"
              label={t.name}
              defaultValue={user?.email.split('@')[0]}
              data-testid="profile-name-input"
            />
            <Input
              id="email"
              type="email"
              label={t.email}
              defaultValue={user?.email}
              data-testid="profile-email-input"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex items-end gap-2">
              <Input
                id="password"
                type="password"
                label={t.password}
                defaultValue="••••••••"
                disabled
                className="flex-1"
                data-testid="profile-password-input"
              />
              <Button
                type="button"
                variant="outline"
                data-testid="change-password-btn"
                className="whitespace-nowrap"
              >
                <KeyRound className="mr-2 h-4 w-4" />
                {t.changePassword}
              </Button>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" data-testid="save-profile-btn">
              {t.saveChanges}
            </Button>
          </div>
        </form>
      </Card>

      <Card data-testid="my-reports-card">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-800">
            {t.myReports}
          </h2>
          <p className="text-sm text-slate-500">{t.myReportsSubtitle}</p>
        </div>

        <div className="overflow-x-auto">
          <table
            data-testid="reports-table"
            className="w-full text-left text-sm text-slate-600"
          >
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">{t.reportName}</th>
                <th className="px-4 py-3">{t.dateUploaded}</th>
                <th className="px-4 py-3 text-right">{t.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {reports.map((report) => (
                <tr
                  key={report._id || report.filename}
                  data-testid={`report-row-${report.filename}`}
                  className="hover:bg-slate-50/50"
                >
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {report.filename}
                  </td>
                  <td className="px-4 py-3">{report.date}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        data-testid={`download-report-btn-${report.filename}`}
                        className="p-1.5 text-slate-500 hover:text-brand-600 transition-colors disabled:opacity-50"
                        title={t.download}
                        disabled={isDownloading === report.filename}
                        onClick={() => handleDownloadReport(report.filename)}
                      >
                        <Download className="h-4 w-4" />
                      </button>
                      <button
                        data-testid={`delete-report-btn-${report.filename}`}
                        className="p-1.5 text-slate-500 hover:text-red-600 transition-colors disabled:opacity-50"
                        title={t.delete}
                        disabled={isDeleting === report._id}
                        onClick={() => handleDeleteReport(report._id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}