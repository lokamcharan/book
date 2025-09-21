import React, { useEffect, useState } from "react";
import { Container, Grid, Typography, Toolbar, Box, Alert, Snackbar, Button } from "@mui/material";
import AppBarHeader from "../components/AppBarHearder";
import Sidebar from "../components/Sidebar";
import BookCard from "../components/BookCard";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchBooks, fetchUserBooks, borrow, purchase, returnBook } from "../features/books/bookSlice";

const UserDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { allBooks, borrowed, purchased, loading, error } = useAppSelector((s) => s.books);
  const { user } = useAppSelector((s) => s.auth);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" as "success" | "error" });

  useEffect(() => {
    dispatch(fetchBooks());
    dispatch(fetchUserBooks());
  }, [dispatch]);

  // Debug logging
  useEffect(() => {
    console.log("UserDashboard - allBooks:", allBooks);
    console.log("UserDashboard - borrowed:", borrowed);
    console.log("UserDashboard - purchased:", purchased);
    console.log("UserDashboard - borrowed length:", borrowed?.length);
    console.log("UserDashboard - purchased length:", purchased?.length);
    if (borrowed && borrowed.length > 0) {
      console.log("UserDashboard - first borrowed item:", borrowed[0]);
    }
    if (purchased && purchased.length > 0) {
      console.log("UserDashboard - first purchased item:", purchased[0]);
    }
  }, [allBooks, borrowed, purchased]);

  const handleBorrow = async (bookId: string) => {
    try {
      await dispatch(borrow({ bookId })).unwrap();
      setSnackbar({ open: true, message: "Book borrowed successfully!", severity: "success" });
      dispatch(fetchBooks());
      dispatch(fetchUserBooks());
    } catch (err: any) {
      setSnackbar({ open: true, message: err.message || "Failed to borrow book", severity: "error" });
    }
  };

  const handlePurchase = async (bookId: string, price?: number) => {
    try {
      await dispatch(purchase({ bookId, price })).unwrap();
      setSnackbar({ open: true, message: "Book purchased successfully!", severity: "success" });
      dispatch(fetchBooks());
      dispatch(fetchUserBooks());
    } catch (err: any) {
      setSnackbar({ open: true, message: err.message || "Failed to purchase book", severity: "error" });
    }
  };

  const handleReturn = async (bookId: string) => {
    try {
      await dispatch(returnBook({ bookId })).unwrap();
      setSnackbar({ open: true, message: "Book returned successfully!", severity: "success" });
      dispatch(fetchBooks());
      dispatch(fetchUserBooks());
    } catch (err: any) {
      setSnackbar({ open: true, message: err.message || "Failed to return book", severity: "error" });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleRefresh = () => {
    dispatch(fetchBooks());
    dispatch(fetchUserBooks());
  };

  return (
    <>
      <AppBarHeader />
      {/* <Sidebar role="user" /> */}
      <Container sx={{ marginLeft: 30, mt: 2 }}>
        <Toolbar />
        <Typography variant="h4" sx={{ mb: 1 }}>User Dashboard</Typography>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          {user && (
            <Typography variant="h6" color="primary">
              Welcome, {user.name}! (Role: {user.role})
            </Typography>
          )}
          <Button
            variant="outlined"
            onClick={handleRefresh}
            disabled={loading}
          >
            Refresh
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ mt: 3 }}>
          <Typography variant="h6">All Books ({allBooks?.length || 0} total)</Typography>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {loading ? (
              <Typography variant="body2" color="text.secondary" sx={{ p: 2 }}>
                Loading books...
              </Typography>
            ) : allBooks && allBooks.length > 0 ? (
              allBooks.map((b) => (
                <Grid item key={b._id}>
                  <BookCard 
                    book={b} 
                    onBorrow={b.status === "available" ? handleBorrow : undefined}
                    onPurchase={b.status === "available" ? handlePurchase : undefined}
                  />
                </Grid>
              ))
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{ p: 2 }}>
                No books found.
              </Typography>
            )}
          </Grid>
        </Box>

        <Box sx={{ mt: 4 }}>
          <Typography variant="h6">My Borrowed Books ({borrowed?.length || 0})</Typography>
          {borrowed && borrowed.length > 0 && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Books you have borrowed and can return
            </Typography>
          )}
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {borrowed && borrowed.length > 0 ? (
              borrowed.map((r: any) => (
                <Grid item key={r._id}>
                  <BookCard 
                    book={r.book} 
                    onReturn={() => handleReturn(r.book._id)}
                  />
                </Grid>
              ))
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{ p: 2 }}>
                No borrowed books found. Borrow a book to see it here!
              </Typography>
            )}
          </Grid>
        </Box>

        <Box sx={{ mt: 4 }}>
          <Typography variant="h6">My Purchased Books ({purchased?.length || 0})</Typography>
          {purchased && purchased.length > 0 && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Books you have purchased and own
            </Typography>
          )}
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {purchased && purchased.length > 0 ? (
              purchased.map((p: any) => (
                <Grid item key={p._id}>
                  <BookCard book={p.book} />
                </Grid>
              ))
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{ p: 2 }}>
                No purchased books found. Purchase a book to see it here!
              </Typography>
            )}
          </Grid>
        </Box>
      </Container>

      {/* Success/Error Feedback Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default UserDashboard;
