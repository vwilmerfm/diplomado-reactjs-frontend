import { Box } from '@mui/material';
import {
    UserDialog,
    UserFilter,
    UserHeader,
    UserTable,
} from '../../components';
import { useEffect, useState } from 'react';
import type { UserFilterStatusType, UserType, UserActionState } from '../../components/users/types';
import type { GridPaginationModel, GridSortModel } from '@mui/x-data-grid';
import { useAlert, useAxios } from '../../hooks';
import { errorHelper, hanleZodError } from '../../helpers';
import { schemaUserManagement, type UserManagementFormValues } from '../../models';

export const UsersPage = () => {
    const { showAlert } = useAlert();
    const axios = useAxios();

    const [filterStatus, setFilterStatus] = useState<UserFilterStatusType>('all');
    const [search, setSearch] = useState('');
    const [users, setUsers] = useState<UserType[]>([]);
    const [total, setTotal] = useState(0);
    const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
        page: 0,
        pageSize: 10,
    });
    const [sortModel, setSortModel] = useState<GridSortModel>([]);
    const [openDialog, setOpenDialog] = useState(false);
    const [user, setUser] = useState<UserType | null>(null);

    useEffect(() => {
        listUsersApi();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search, filterStatus, paginationModel, sortModel]);

    const listUsersApi = async () => {
        try {
            const orderBy = sortModel[0]?.field;
            const orderDir = sortModel[0]?.sort;

            const params: any = {
                page: paginationModel.page + 1,
                limit: paginationModel.pageSize,
            };

            if (orderBy) params.orderBy = orderBy;
            if (orderDir) params.orderDir = orderDir;
            if (search.trim()) params.search = search.trim();

            if (filterStatus !== 'all') {
                params.status = filterStatus;
            }


            const response = await axios.get('/users', { params });
            setUsers(response.data.data || []);
            setTotal(response.data.total || 0);
        } catch (error) {
            console.error('Error al cargar usuarios:', error);
            showAlert(errorHelper(error), 'error');
            setUsers([]);
            setTotal(0);
        }
    };

    const handleOpenCreateDialog = () => {
        setOpenDialog(true);
        setUser(null);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setUser(null);
    };

    const handleOpenEditDialog = (user: UserType) => {
        setOpenDialog(true);
        setUser(user);
    };

    const handleCreateEdit = async (
        _: UserActionState | undefined,
        formdata: FormData
    ): Promise<UserActionState | undefined> => {
        const rawData: UserManagementFormValues = {
            username: formdata.get('username') as string,
            password: formdata.get('password') as string,
            confirmPassword: formdata.get('confirmPassword') as string,
        };

        try {
            const schema = user?.id ?
                schemaUserManagement.partial({ password: true, confirmPassword: true }) :
                schemaUserManagement;

            schema.parse(rawData);

            const dataToSend = {
                username: rawData.username,
                ...(rawData.password && { password: rawData.password }),
            };

            if (user?.id) {
                await axios.put(`/users/${user.id}`, dataToSend);
                showAlert('Usuario editado correctamente', 'success');
            } else {
                await axios.post('/users', dataToSend);
                showAlert('Usuario creado correctamente', 'success');
            }

            listUsersApi();
            handleCloseDialog();
            return;
        } catch (error) {
            const err = hanleZodError<UserManagementFormValues>(error, rawData);
            showAlert(err.message, 'error');
            return err;
        }
    };

    const handleDelete = async (id: number) => {
        try {
            const confirmed = window.confirm('¿Estás seguro de eliminar este usuario?');
            if (!confirmed) return;

            await axios.delete(`/users/${id}`);
            showAlert('Usuario eliminado correctamente', 'success');
            listUsersApi();
        } catch (error) {
            showAlert(errorHelper(error), 'error');
        }
    };

    const handleToggleStatus = async (id: number, currentStatus: boolean) => {
        try {
            const action = currentStatus ? 'desactivar' : 'activar';
            const confirmed = window.confirm(
                `¿Estás seguro de ${action} este usuario?`
            );
            if (!confirmed) return;

            const newStatus = currentStatus ? 'inactive' : 'active';
            await axios.patch(`/users/${id}`, { status: newStatus });
            showAlert(`Usuario ${action === 'activar' ? 'activado' : 'desactivado'} correctamente`, 'success');
            listUsersApi();
        } catch (error) {
            console.error('Error al cambiar estado:', error);
            showAlert(errorHelper(error), 'error');
        }
    };

    return (
        <Box sx={{ width: '100%' }}>
            <UserHeader handleOpenCreateDialog={handleOpenCreateDialog} />

            <UserFilter
                filterStatus={filterStatus}
                setFilterStatus={setFilterStatus}
                setSearch={setSearch}
            />

            <UserTable
                users={users}
                rowCount={total}
                paginationModel={paginationModel}
                setPaginationModel={setPaginationModel}
                sortModel={sortModel}
                setSortModel={setSortModel}
                handleDelete={handleDelete}
                handleToggleStatus={handleToggleStatus}
                handleOpenEditDialog={handleOpenEditDialog}
            />

            <UserDialog
                open={openDialog}
                user={user}
                onClose={handleCloseDialog}
                handleCreateEdit={handleCreateEdit}
            />
        </Box>
    );
};