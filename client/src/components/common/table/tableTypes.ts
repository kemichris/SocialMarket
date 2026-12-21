import type { ReactNode } from 'react';

export interface TableColumn<T> {
    key: keyof T | 'actions';
    label: string;
    render?: (row: T) => ReactNode;
    className?: string;
}
