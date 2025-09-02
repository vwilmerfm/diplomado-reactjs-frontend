import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Box,
    CircularProgress,
    IconButton,
    InputAdornment,
    Typography,
} from '@mui/material';
import { Visibility, VisibilityOff, Close } from '@mui/icons-material';
import { useState, useActionState } from 'react';
import type { UserType, UserActionState } from './types';
import { createInitialState } from '../../helpers';
import type { UserManagementFormValues } from '../../models';

const initialState = createInitialState<UserManagementFormValues>();

interface Props {
    open: boolean;
    user: UserType | null;
    onClose: () => void;
    handleCreateEdit: (
        state: UserActionState | undefined,
        formData: FormData
    ) => Promise<UserActionState | undefined>;
}

export const UserDialog = ({ open, user, onClose, handleCreateEdit }: Props) => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [state, submitAction, isPending] = useActionState(
        handleCreateEdit,
        initialState
    );

    const isEdit = !!user?.id;

    const handleClose = () => {
        setShowPassword(false);
        setShowConfirmPassword(false);
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: { borderRadius: 3 }
            }}
        >
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h5" component="div" fontWeight="bold">
                    {isEdit ? 'Editar Usuario' : 'Nuevo Usuario'}
                </Typography>
                <IconButton onClick={handleClose} size="small">
                    <Close />
                </IconButton>
            </DialogTitle>

            <Box component="form" action={submitAction}>
                <DialogContent dividers sx={{ py: 3 }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                        <TextField
                            name="username"
                            label="Nombre de Usuario"
                            fullWidth
                            required
                            autoFocus
                            disabled={isPending}
                            defaultValue={user?.username || state?.formData?.username || ''}
                            error={!!state?.errors?.username}
                            helperText={state?.errors?.username}
                            variant="outlined"
                        />

                        <TextField
                            name="password"
                            label={isEdit ? 'Nueva Contraseña (opcional)' : 'Contraseña'}
                            type={showPassword ? 'text' : 'password'}
                            fullWidth
                            required={!isEdit}
                            disabled={isPending}
                            defaultValue={state?.formData?.password || ''}
                            error={!!state?.errors?.password}
                            helperText={
                                state?.errors?.password ||
                                (isEdit ? 'Dejar vacío para mantener la contraseña actual' : 'Mínimo 6 caracteres')
                            }
                            variant="outlined"
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() => setShowPassword(!showPassword)}
                                            edge="end"
                                            size="small"
                                        >
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <TextField
                            name="confirmPassword"
                            label="Confirmar Contraseña"
                            type={showConfirmPassword ? 'text' : 'password'}
                            fullWidth
                            required={!isEdit}
                            disabled={isPending}
                            defaultValue={state?.formData?.confirmPassword || ''}
                            error={!!state?.errors?.confirmPassword}
                            helperText={
                                state?.errors?.confirmPassword ||
                                'Debe coincidir con la contraseña'
                            }
                            variant="outlined"
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            edge="end"
                                            size="small"
                                        >
                                            {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Box>
                </DialogContent>

                <DialogActions sx={{ p: 2.5, gap: 1 }}>
                    <Button
                        onClick={handleClose}
                        variant="outlined"
                        disabled={isPending}
                        sx={{ borderRadius: 2, px: 3 }}
                    >
                        Cancelar
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={isPending}
                        startIcon={
                            isPending ? <CircularProgress size={18} color="inherit" /> : null
                        }
                        sx={{ borderRadius: 2, px: 3 }}
                    >
                        {isPending
                            ? 'Procesando...'
                            : isEdit
                                ? 'Actualizar'
                                : 'Crear Usuario'
                        }
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
};