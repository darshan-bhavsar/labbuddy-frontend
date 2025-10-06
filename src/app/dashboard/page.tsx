'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { User, UserType, getCurrentUser } from '@/lib/auth';
import { reportsAPI, patientsAPI, hospitalsAPI } from '@/lib/api';
import { formatDate, getStatusColor } from '@/lib/utils';
import { FileText, Users, Building2, Activity } from 'lucide-react';

const DashboardPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<UserType | null>(null);
  const [stats, setStats] = useState({
    totalReports: 0,
    totalPatients: 0,
    totalHospitals: 0,
    pendingReports: 0,
  });
  const [recentReports, setRecentReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const currentUser = await getCurrentUser();
        if (!currentUser) {
          router.push('/login');
          return;
        }
        setUser(currentUser);

        // Load dashboard data based on user role
        if (currentUser.role === 'LAB_ADMIN' || currentUser.role === 'LAB_STAFF') {
          const [reportsRes, patientsRes, hospitalsRes] = await Promise.all([
            reportsAPI.getAll({ lab_id: currentUser.lab_id }),
            patientsAPI.getAll(currentUser.lab_id),
            hospitalsAPI.getAll(currentUser.lab_id),
          ]);

          setStats({
            totalReports: reportsRes.data.length,
            totalPatients: patientsRes.data.length,
            totalHospitals: hospitalsRes.data.length,
            pendingReports: reportsRes.data.filter((r: any) => 
              ['BOOKED', 'SAMPLE_COLLECTED', 'IN_PROCESS'].includes(r.status)
            ).length,
          });

          setRecentReports(reportsRes.data.slice(0, 5));
        } else if (currentUser.role === 'HOSPITAL_USER') {
          const reportsRes = await reportsAPI.getAll({ hospital_id: currentUser.hospital_id });
          
          setStats({
            totalReports: reportsRes.data.length,
            totalPatients: 0,
            totalHospitals: 0,
            pendingReports: reportsRes.data.filter((r: any) => 
              ['BOOKED', 'SAMPLE_COLLECTED', 'IN_PROCESS'].includes(r.status)
            ).length,
          });

          setRecentReports(reportsRes.data.slice(0, 5));
        }
      } catch (error) {
        console.error('Error loading dashboard:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboard();
  }, [router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const statCards = [
    {
      title: 'Total Reports',
      value: stats.totalReports,
      icon: FileText,
      color: 'text-blue-600',
    },
    {
      title: 'Total Patients',
      value: stats.totalPatients,
      icon: Users,
      color: 'text-green-600',
    },
    {
      title: 'Total Hospitals',
      value: stats.totalHospitals,
      icon: Building2,
      color: 'text-purple-600',
    },
    {
      title: 'Pending Reports',
      value: stats.pendingReports,
      icon: Activity,
      color: 'text-orange-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to LabBuddy - Pathology Lab Management System</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg bg-gray-100 ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Reports</CardTitle>
          <CardDescription>
            Latest report activities in your system
          </CardDescription>
        </CardHeader>
        <CardContent>
          {recentReports.length > 0 ? (
            <div className="space-y-4">
              {recentReports.map((report: any) => (
                <div key={report.report_id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">
                      Report #{report.report_id}
                    </p>
                    <p className="text-sm text-gray-600">
                      Patient: {report.patient?.name || 'Unknown'}
                    </p>
                    <p className="text-sm text-gray-500">
                      Created: {formatDate(report.created_at)}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                      {report.status.replace('_', ' ')}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => router.push(`/reports/${report.report_id}`)}
                    >
                      View
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No reports found
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common tasks you can perform
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(user.role === 'LAB_ADMIN' || user.role === 'LAB_STAFF') && (
              <>
                <Button
                  variant="outline"
                  className="h-20 flex-col"
                  onClick={() => router.push('/reports/new')}
                >
                  <FileText className="h-6 w-6 mb-2" />
                  Create Report
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col"
                  onClick={() => router.push('/patients/new')}
                >
                  <Users className="h-6 w-6 mb-2" />
                  Add Patient
                </Button>
              </>
            )}
            {user.role === 'LAB_ADMIN' && (
              <Button
                variant="outline"
                className="h-20 flex-col"
                onClick={() => router.push('/hospitals/new')}
              >
                <Building2 className="h-6 w-6 mb-2" />
                Add Hospital
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardPage;
