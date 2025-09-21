// import React, { useState } from "react";
// import { Container, TextField, Button, Typography, Box, MenuItem, Alert } from "@mui/material";
// import { useAppDispatch, useAppSelector } from "../app/hooks";
// import { registerUser } from "../features/auth/authSlice";

// const Register: React.FC = () => {
//   const dispatch = useAppDispatch();
//   const { loading, error } = useAppSelector((s) => s.auth);

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState<"user" | "librarian" | "admin">("user");

//   const submit = (e: React.FormEvent) => {
//     e.preventDefault();
//     dispatch(registerUser({ name, email, password, role }));
//   };

//   return (
//     <Container maxWidth="sm" sx={{ mt: 10 }}>
//       <Typography variant="h4" align="center" gutterBottom>Register</Typography>
//       {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
//       <Box component="form" onSubmit={submit} sx={{ display: "grid", gap: 2 }}>
//         <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
//         <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
//         <TextField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
//         <TextField select label="Role" value={role} onChange={(e) => setRole(e.target.value as any)}>
//           <MenuItem value="user">User</MenuItem>
//           <MenuItem value="librarian">Librarian</MenuItem>
//           <MenuItem value="admin">Admin</MenuItem>
//         </TextField>
//         <Button type="submit" variant="contained" disabled={loading}>{loading ? "Registering..." : "Register"}</Button>
//       </Box>
//     </Container>
//   );
// };

// export default Register;

import React, { useState, useEffect } from "react";
import { 
  Container, 
  TextField, 
  Button, 
  Typography, 
  Box, 
  MenuItem, 
  Alert, 
  Paper,
  InputAdornment,
  IconButton,
  Divider,
  Stack,
  Chip
} from "@mui/material";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { registerUser, clearError } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

const Register: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useAppSelector((s) => s.auth);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<"user" | "librarian" | "admin">("user");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(clearError()); // Clear any previous errors
    dispatch(registerUser({ name, email, password, role }));
  };

  // Note: Removed automatic redirect to let user see success message

  const handleLoginRedirect = () => {
    console.log("Navigating to login page...");
    navigate("/login");
  };

  const getRoleIcon = (roleType: string) => {
    switch (roleType) {
      case "admin":
        return <>Admin</>;
      case "librarian":
        return <>Librarian</>;
      default:
        return <>User</>;
    }
  };

  const getRoleColor = (roleType: string) => {
    switch (roleType) {
      case "admin":
        return "error";
      case "librarian":
        return "warning";
      default:
        return "primary";
    }
  };

  return (
    <Container component="main" maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          py: 4,
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            width: "100%",
            borderRadius: 2,
          }}
        >
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <span style={{ fontSize: 40, marginBottom: 16, color: "#1976d2" }}>Register</span>
            <Typography variant="h4" component="h1" gutterBottom>
              Create Account
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Join our book management system today
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {user && !loading && (
            <Alert severity="success" sx={{ mb: 3 }}>
              Registration successful! You can now sign in with your credentials.
            </Alert>
          )}

          <Box component="form" onSubmit={submit} noValidate>
            <Stack spacing={2}>
              <TextField
                fullWidth
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <span style={{ color: "#666" }}>Name</span>
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <span style={{ color: "#666" }}>Email</span>
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label="Password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <span style={{ color: "#666" }}>Password</span>
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? "Hide" : "Show"}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                select
                label="Select Role"
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                variant="outlined"
              >
                <MenuItem value="user">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
User
                    <Box>
                      <Typography variant="body1">User</Typography>
                      <Typography variant="caption" color="text.secondary">
                        Browse and borrow books
                      </Typography>
                    </Box>
                  </Box>
                </MenuItem>
                <MenuItem value="librarian">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
Librarian
                    <Box>
                      <Typography variant="body1">Librarian</Typography>
                      <Typography variant="caption" color="text.secondary">
                        Manage book requests
                      </Typography>
                    </Box>
                  </Box>
                </MenuItem>
                <MenuItem value="admin">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
Admin
                    <Box>
                      <Typography variant="body1">Admin</Typography>
                      <Typography variant="caption" color="text.secondary">
                        Full system access
                      </Typography>
                    </Box>
                  </Box>
                </MenuItem>
              </TextField>

              <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                <Chip
                  icon={getRoleIcon(role)}
                  label={`Selected: ${role.charAt(0).toUpperCase() + role.slice(1)}`}
                  color={getRoleColor(role) as any}
                  variant="outlined"
                />
              </Box>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                size="large"
                sx={{ mt: 2, mb: 2 }}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </Button>
            </Stack>
          </Box>

          {/* Show login button after successful registration */}
          {user && !loading && (
            <Box sx={{ textAlign: "center", mb: 3 }}>
              <Button
                variant="contained"
                color="success"
                onClick={handleLoginRedirect}
              >
                Go to Login
              </Button>
            </Box>
          )}

          <Divider sx={{ my: 3 }} />

          <Box sx={{ textAlign: "center" }}>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Already have an account?
            </Typography>
            <Button
              variant="outlined"
              onClick={handleLoginRedirect}
            >
              Sign In
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Register;

