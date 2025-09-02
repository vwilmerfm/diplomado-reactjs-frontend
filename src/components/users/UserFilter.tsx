import {
    Box,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    Paper,
    InputAdornment,
} from '@mui/material';
import { Search, FilterList } from '@mui/icons-material';
import { useState, useEffect, useRef } from 'react';
import type { UserFilterStatusType } from './types';

interface Props {
    filterStatus: UserFilterStatusType;
    setFilterStatus: (status: UserFilterStatusType) => void;
    setSearch: (search: string) => void;
}

export const UserFilter = ({ filterStatus, setFilterStatus, setSearch }: Props) => {
    const [searchInput, setSearchInput] = useState('');
    const debounceRef = useRef<NodeJS.Timeout | null>(null);

    const handleSearchChange = (value: string) => {
        setSearchInput(value);

        // Limpiar timeout anterior
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        // Configurar nuevo timeout
        debounceRef.current = setTimeout(() => {
            setSearch(value);
        }, 500);
    };

    // Cleanup del timeout
    useEffect(() => {
        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, []);

    return (
        <Paper
            sx={{
                p: 2,
                mb: 2,
                display: 'flex',
                gap: 2,
                alignItems: 'center',
                flexWrap: 'wrap',
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <FilterList color="primary" />
                <span style={{ fontWeight: 600, color: '#1976d2' }}>Filtros:</span>
            </Box>

            <TextField
                size="small"
                placeholder="Buscar por nombre de usuario..."
                value={searchInput}
                onChange={(e) => handleSearchChange(e.target.value)}
                sx={{ minWidth: 250 }}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <Search color="primary" />
                        </InputAdornment>
                    ),
                }}
            />

            <FormControl size="small" sx={{ minWidth: 150 }}>
                <InputLabel>Estado</InputLabel>
                <Select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as UserFilterStatusType)}
                    label="Estado"
                >
                    <MenuItem value="all">Todos</MenuItem>
                    <MenuItem value="active">Activos</MenuItem>
                    <MenuItem value="inactive">Inactivos</MenuItem>
                </Select>
            </FormControl>
        </Paper>
    );
};