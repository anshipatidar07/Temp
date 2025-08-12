"use client"
import React, { useState } from 'react';
import ExcelJS from "exceljs";

import {
  ChevronLeft,
  ChevronRight,
  Upload,
  CheckCircle,
  AlertCircle,
  FileText,
  Download,
  Users,
  Mail,
  Phone,
  Calendar,
  X,
  Search,
  Filter
} from "lucide-react";

const DataTable = ({ data, columns, onPageChange, currentPage, totalPages, rowsPerPage, onRowsPerPageChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const filteredData = data.filter(row =>
    Object.values(row).some(value =>
      value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortConfig.key) return 0;
    
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];
    
    if (sortConfig.direction === 'asc') {
      return aValue > bValue ? 1 : -1;
    }
    return aValue < bValue ? 1 : -1;
  });

  const paginatedData = sortedData.slice(
    currentPage * rowsPerPage,
    (currentPage + 1) * rowsPerPage
  );

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc'
    });
  };

  return (
    <div className="bg-white shadow-sm rounded-lg">
      {/* Search and Controls */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search guests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2 ml-4">
            <span className="text-sm text-gray-600">Rows per page:</span>
            <select
              value={rowsPerPage}
              onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 text-sm"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>
        <div className="text-sm text-gray-600">
          Showing {currentPage * rowsPerPage + 1} to {Math.min((currentPage + 1) * rowsPerPage, sortedData.length)} of {sortedData.length} entries
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort(column.key)}
                >
                  <div className="flex items-center gap-1">
                    {column.label}
                    {sortConfig.key === column.key && (
                      <span className="text-blue-600">
                        {sortConfig.direction === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50">
                {columns.map((column) => (
                  <td key={column.key} className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                    {column.render ? column.render(row[column.key], row) : row[column.key] || '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 0}
          className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        
        <div className="flex items-center gap-2">
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let pageNum = i;
            if (totalPages > 5 && currentPage > 2) {
              pageNum = Math.max(0, Math.min(currentPage - 2 + i, totalPages - 1));
            }
            
            return (
              <button
                key={pageNum}
                onClick={() => onPageChange(pageNum)}
                className={`px-3 py-1 text-sm rounded ${
                  currentPage === pageNum
                    ? 'bg-blue-600 text-white'
                    : 'border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {pageNum + 1}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages - 1}
          className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
};

 interface GuestData {
  familyHeadName: string;
  firstName: string;
  lastName: string;
  gender: string;
  side: string;
  phoneNumber: string;
  whatsappNumber: string;
  isFamilyHead: string;
  numberOfKids: number;
  rsvpStatus: string;
  guestCategory: string;
  accommodationStatus: string;
}
const GuestListStep: React.FC<{
  data: GuestData[] | null;
  currentPage: number;
  rowsPerPage: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
  onReset: () => void;
}> = ({ data, currentPage, rowsPerPage, onPageChange, onRowsPerPageChange, onReset }) => {
  if (!data) return null;

  const totalPages = Math.ceil(data.length / rowsPerPage);

  const columns = [
    { key: 'familyHeadName', label: 'Family Head' },
    { key: 'firstName', label: 'First Name' },
    { key: 'lastName', label: 'Last Name' },
    { 
      key: 'gender', 
      label: 'Gender',
      render: (value: string) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          value === 'Male' ? 'bg-blue-100 text-blue-800' : 
          value === 'Female' ? 'bg-pink-100 text-pink-800' : 
          'bg-gray-100 text-gray-800'
        }`}>
          {value || '-'}
        </span>
      )
    },
    { 
      key: 'side', 
      label: 'Side',
      render: (value: string) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          value === 'Bride' ? 'bg-purple-100 text-purple-800' : 
          value === 'Groom' ? 'bg-green-100 text-green-800' : 
          'bg-gray-100 text-gray-800'
        }`}>
          {value || '-'}
        </span>
      )
    },
    { key: 'phoneNumber', label: 'Phone' },
    { key: 'whatsappNumber', label: 'WhatsApp' },
    { 
      key: 'isFamilyHead', 
      label: 'Family Head',
      render: (value: string) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          value === 'Yes' ? 'bg-green-100 text-green-800' : 
          value === 'No' ? 'bg-gray-100 text-gray-800' : 
          'bg-red-100 text-red-800'
        }`}>
          {value || 'Not Set'}
        </span>
      )
    },
    { key: 'numberOfKids', label: 'Kids' },
    { 
      key: 'rsvpStatus', 
      label: 'RSVP Status',
      render: (value: string) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          value === 'Confirmed' ? 'bg-green-100 text-green-800' : 
          value === 'Declined' ? 'bg-red-100 text-red-800' : 
          'bg-yellow-100 text-yellow-800'
        }`}>
          {value || 'Pending'}
        </span>
      )
    },
    { 
      key: 'guestCategory', 
      label: 'Category',
      render: (value: string) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          value === 'Family' ? 'bg-blue-100 text-blue-800' : 
          value === 'Friends' ? 'bg-green-100 text-green-800' : 
          value === 'Colleagues' ? 'bg-purple-100 text-purple-800' :
          value === 'Relatives' ? 'bg-orange-100 text-orange-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value || '-'}
        </span>
      )
    },
    { 
      key: 'accommodationStatus', 
      label: 'Accommodation',
      render: (value: string) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          value === 'Required' ? 'bg-red-100 text-red-800' : 
          value === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
          'bg-gray-100 text-gray-800'
        }`}>
          {value || 'Not Required'}
        </span>
      )
    }
  ];

  const stats = {
    total: data.length,
    confirmed: data.filter(g => g.rsvpStatus === 'Confirmed').length,
    pending: data.filter(g => g.rsvpStatus === 'Pending' || !g.rsvpStatus).length,
    declined: data.filter(g => g.rsvpStatus === 'Declined').length,
    familyHeads: data.filter(g => g.isFamilyHead === 'Yes').length,
    accommodationRequired: data.filter(g => g.accommodationStatus === 'Required').length
  };

 

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Guest List Review</h2>
          <p className="text-gray-600 mt-1">Review your imported guest data before finalizing</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onReset}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Import Another List
          </button>
          <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
            Finalize Import
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-700">{stats.total}</p>
            <p className="text-sm text-blue-600">Total Guests</p>
          </div>
        </div>
        
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-700">{stats.confirmed}</p>
            <p className="text-sm text-green-600">Confirmed</p>
          </div>
        </div>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-700">{stats.pending}</p>
            <p className="text-sm text-yellow-600">Pending</p>
          </div>
        </div>
        
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-red-700">{stats.declined}</p>
            <p className="text-sm text-red-600">Declined</p>
          </div>
        </div>
        
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-700">{stats.familyHeads}</p>
            <p className="text-sm text-purple-600">Family Heads</p>
          </div>
        </div>
        
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-700">{stats.accommodationRequired}</p>
            <p className="text-sm text-orange-600">Need Accommodation</p>
          </div>
        </div>
      </div>

      {/* Guest Table */}
      <DataTable
        data={data}
        columns={columns}
        currentPage={currentPage}
        totalPages={totalPages}
        rowsPerPage={rowsPerPage}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
      />
    </div>
  );
};

export default GuestListStep;