import React from "react";
import { Drawer, List, ListItem, ListItemText } from "@mui/material";
import { useNavigate } from "react-router-dom";

interface Props { role: string; }

const Sidebar: React.FC<Props> = ({ role }) => {
  const navigate = useNavigate();

  const items = role === "admin" ? ["Dashboard", "Manage Users"] :
                role === "librarian" ? ["Dashboard", "Manage Books"] :
                ["Dashboard", "My Books"];

  return (
    <Drawer variant="permanent" anchor="left" sx={{ width: 240, flexShrink: 0 }}>
      <List>
        {items.map((text) => (
          <ListItem button key={text} onClick={() => navigate(`/${role.toLowerCase()}/${text.toLowerCase().replace(" ", "")}`)}>
            <ListItemText primary={text} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
