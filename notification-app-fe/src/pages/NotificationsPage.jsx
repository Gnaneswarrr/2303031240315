import { useState } from "react";
import {
  Alert,
  Badge,
  Box,
  CircularProgress,
  Divider,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { NotificationCard } from "../components/NotificationCard";
import { NotificationFilter } from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";

export function NotificationsPage() {
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);

  const { notifications, loading, error } = useNotifications();

  const unreadCount = notifications.length;

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
  };

  const filteredNotifications =
    filter === ""
      ? notifications
      : notifications.filter((n) => n.Type === filter);

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", px: 2, py: 4 }}>
      <Stack direction="row" alignItems="center" spacing={1.5} mb={3}>
        <Badge badgeContent={unreadCount} color="primary">
          <NotificationsIcon />
        </Badge>

        <Typography variant="h5" fontWeight={700}>
          Notifications
        </Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <NotificationFilter
        value={filter}
        onChange={handleFilterChange}
      />

      <Box mt={3}>
        {loading && (
          <Box display="flex" justifyContent="center">
            <CircularProgress />
          </Box>
        )}

        {!loading && error && (
          <Alert severity="error">{error}</Alert>
        )}

        {!loading &&
          !error &&
          filteredNotifications.map((notification) => (
            <NotificationCard
              key={notification.ID}
              notification={notification}
            />
          ))}

        {!loading &&
          !error &&
          filteredNotifications.length === 0 && (
            <Alert severity="info">
              No notifications found.
            </Alert>
          )}
      </Box>

      <Box display="flex" justifyContent="center" mt={4}>
        <Pagination
          count={1}
          page={page}
          onChange={handlePageChange}
        />
      </Box>
    </Box>
  );
}