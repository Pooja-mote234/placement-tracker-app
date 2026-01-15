import React, { useState } from 'react';
import { FiChevronUp, FiChevronDown } from 'react-icons/fi';
import LoadingSpinner from './LoadingSpinner';
import './Table.css';

const Table = ({ columns, data, loading, onSort, sortColumn, sortDirection }) => {
    const handleSort = (columnKey) => {
        if (onSort) {
            const newDirection = sortColumn === columnKey && sortDirection === 'asc' ? 'desc' : 'asc';
            onSort(columnKey, newDirection);
        }
    };

    if (loading) {
        return (
            <div className="table-loading">
                <LoadingSpinner />
            </div>
        );
    }

    if (!data || data.length === 0) {
        return (
            <div className="table-empty">
                <p>No data available</p>
            </div>
        );
    }

    return (
        <div className="table-container">
            <table className="table">
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <th
                                key={column.key}
                                onClick={() => column.sortable && handleSort(column.key)}
                                className={column.sortable ? 'sortable' : ''}
                            >
                                <div className="th-content">
                                    {column.label}
                                    {column.sortable && sortColumn === column.key && (
                                        <span className="sort-icon">
                                            {sortDirection === 'asc' ? <FiChevronUp /> : <FiChevronDown />}
                                        </span>
                                    )}
                                </div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                            {columns.map((column) => (
                                <td key={column.key}>
                                    {column.render ? column.render(row) : row[column.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
