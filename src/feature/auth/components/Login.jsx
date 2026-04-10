import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Box, TextField, Button, Typography, Paper, Alert, Link, Fade } from '@mui/material';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setMsg('');

    if (password.length < 4) {
      setError("La contraseña debe tener al menos 4 caracteres");
      return;
    }

    const url = isRegister ? 'register' : 'login';
    
    try {
      const res = await axios.post(`http://localhost:5000/api/${url}`, { 
        email: email.trim(), 
        password: password.trim() 
      });

      if (isRegister) {
        setMsg("Registro exitoso. ¡Inicia sesión!");
        setIsRegister(false);
      } else {
        localStorage.setItem('userSession', JSON.stringify(res.data.user));
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error de conexión con el servidor");
    }
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: '#f0f2f5' }}>
      <Fade in={true} timeout={800}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 4, width: '100%', maxWidth: 400 }}>
          <Typography variant="h5" sx={{ textAlign: 'center', mb: 3, fontWeight: 'bold' }}>
            {isRegister ? 'Crear Cuenta' : 'AhorraFacil'}
          </Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {msg && <Alert severity="success" sx={{ mb: 2 }}>{msg}</Alert>}
          <form onSubmit={handleSubmit}>
            <TextField fullWidth label="Email" margin="normal" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
            <TextField fullWidth label="Password" type="password" margin="normal" value={password} onChange={(e)=>setPassword(e.target.value)} required />
            <Button fullWidth variant="contained" type="submit" sx={{ mt: 3, bgcolor: '#0f172a' }}>
              {isRegister ? 'Registrarme' : 'Entrar'}
            </Button>
          </form>
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Link component="button" variant="body2" onClick={() => setIsRegister(!isRegister)}>
              {isRegister ? "¿Ya tienes cuenta? Logueate" : "¿No tienes cuenta? Regístrate"}
            </Link>
          </Box>
        </Paper>
      </Fade>
    </Box>
  );
};

export default Login;