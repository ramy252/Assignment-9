import { Router } from "express";
import * as noteService from "./note.service.js";
import { auth } from "../../middleware/auth.js";

const router = Router();

router.post("/create", auth, noteService.createNote);
router.put("/update/:id", auth, noteService.updateNote);
router.put("/replace/:id", auth, noteService.replaceNote);
router.patch("/all", auth, noteService.updateAllNotes);
router.delete("/delete/:id", auth, noteService.deleteNote);
router.get("/paginate", auth, noteService.getNote);
router.get("/:id", auth, noteService.getNoteById);
router.get("/note-by-content", auth, noteService.getNoteByContent);
router.get("/note-with-user", auth, noteService.getNoteWithUser);
router.get("/aggregate", auth, noteService.getAllNotesAggregate);
router.delete("/delete-all", auth, noteService.deleteAllNotes);

export default router;
