import {
    DataGrid,
    type GridColDef,
    type GridPaginationModel,
    type GridSortModel,
} from '@mui/x-data-grid';
import {
    Box,
    Chip,
    IconButton,
    Tooltip,
} from '@mui/material';
import {
    Edit,
    Delete,
    PersonOff,
    PersonAdd,
} from '@mui/icons-material';
import type { UserType } from './types';

interface Props {
    users: UserType[];
    rowCount: number;
    paginationModel: GridPaginationModel;
    setPaginationModel: (model: GridPaginationModel) => void;
    sortModel: GridSortModel;
    setSortModel: (model: GridSortModel) => void;
    handleDelete: (id: number) => void;
    handleToggleStatus: (id: number, currentStatus: boolean) => void;
    handleOpenEditDialog: (user: UserType) => void;
}

export const UserTable = ({
                              users,
                              rowCount,
                              paginationModel,
                              setPaginationModel,
                              sortModel,
                              setSortModel,
                              handleDelete,
                              handleToggleStatus,
                              handleOpenEditDialog,
                          }: Props) => {
    const columns: GridColDef[] = [
        {
            field: 'id',
            headerName: 'ID',
            width: 80,
            sortable: true,
        },
        {
            field: 'username',
            headerName: 'Usuario',
            flex: 1,
            minWidth: 150,
            sortable: true,
        },
        {
            field: 'status',
            headerName: 'Estado',
            width: 120,
            sortable: true,
            renderCell: (params) => (
                <Chip
                    label={params.value === 'active' ? 'Activo' : 'Inactivo'}
                    color={params.value === 'active' ? 'success' : 'error'}
                    size="small"
                    variant="outlined"
                />
            ),
        },
        {
            field: 'createdAt',
            headerName: 'Fecha Creación',
            width: 150,
            sortable: true,
            renderCell: (params) => {
                if (!params.value) return '-';
                const date = new Date(params.value);
                return isNaN(date.getTime()) ? '-' : date.toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                });
            },
        },
        {
            field: 'updatedAt',
            headerName: 'Última Actualización',
            width: 180,
            sortable: true,
            renderCell: (params) => {
                if (!params.value) return '-';
                const date = new Date(params.value);
                return isNaN(date.getTime()) ? '-' : date.toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                });
            },
        },
        {
            field: 'actions',
            headerName: 'Acciones',
            width: 150,
            sortable: false,
            disableColumnMenu: true,
            renderCell: (params) => (
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <Tooltip title="Editar usuario">
                        <IconButton
                            size="small"
                            onClick={() => handleOpenEditDialog(params.row)}
                            color="primary"
                        >
                            <Edit fontSize="small" />
                        </IconButton>
                    </Tooltip>

                    <Tooltip title={params.row.status === 'active' ? 'Desactivar usuario' : 'Activar usuario'}>
                        <IconButton
                            size="small"
                            onClick={() => handleToggleStatus(params.row.id, params.row.status === 'active')}
                            color={params.row.status === 'active' ? 'warning' : 'success'}
                        >
                            {params.row.status === 'active' ? <PersonOff fontSize="small" /> : <PersonAdd fontSize="small" />}
                        </IconButton>
                    </Tooltip>

                    <Tooltip title="Eliminar usuario">
                        <IconButton
                            size="small"
                            onClick={() => handleDelete(params.row.id)}
                            color="error"
                        >
                            <Delete fontSize="small" />
                        </IconButton>
                    </Tooltip>
                </Box>
            ),
        },
    ];

    return (
        <Box sx={{ height: 600, width: '100%' }}>
            <DataGrid
                rows={users}
                columns={columns}
                rowCount={rowCount}
                loading={false}
                pageSizeOptions={[5, 10, 25, 50]}
                paginationModel={paginationModel}
                paginationMode="server"
                onPaginationModelChange={setPaginationModel}
                sortingMode="server"
                sortModel={sortModel}
                onSortModelChange={setSortModel}
                disableRowSelectionOnClick
                sx={{
                    '& .MuiDataGrid-root': {
                        border: 'none',
                    },
                    '& .MuiDataGrid-cell': {
                        borderBottom: 'none',
                    },
                    '& .MuiDataGrid-columnHeaders': {
                        backgroundColor: 'primary.main',
                        color: 'white',
                        borderBottom: 'none',
                    },
                    '& .MuiDataGrid-virtualScroller': {
                        backgroundColor: 'background.paper',
                    },
                    '& .MuiDataGrid-footerContainer': {
                        borderTop: 'none',
                        backgroundColor: 'background.paper',
                    },
                    '& .MuiCheckbox-root': {
                        color: 'white',
                    },
                }}
            />
        </Box>
    );
};