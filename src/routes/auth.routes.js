import express from "express";
import { authenticate, authorize } from "../middleware/middleware.js";
import { ROLES } from "@prisma/client";

const router = express.Router();

import { registerAdmin,registerUser,login } from "../controllers/auth.controller.js";

// registro admin
router.post("/register/admin", registerAdmin);

// registro usuario
router.post("/register/user", registerUser);

// login común
router.post("/login", login);

// Rutas protegidas para probar
router.get("/protected", authenticate, (req, res) => {
  res.json({ 
    message: "Acceso a ruta protegida exitoso", 
    user: { id: req.user.id, role: req.user.role } 
  });
});

router.get("/admin-only", authenticate, authorize(ROLES.ADMIN), (req, res) => {
  res.json({ 
    message: "Solo admins pueden ver esto", 
    user: { id: req.user.id, role: req.user.role } 
  });
});

router.get("/users", authenticate, authorize(ROLES.USER, ROLES.ADMIN), (req, res) => {
  res.json({ 
    message: "Usuarios y admins pueden ver esto", 
    user: { id: req.user.id, role: req.user.role } 
  });
});

export default router;
