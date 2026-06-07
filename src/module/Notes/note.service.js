import { UserModel } from "../../DB/models/user.model.js";

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    if (req.user.id) {
      const user = await UserModel.findById(req.user.id);
      const noteData = await user.notes.create({
        title,
        content,
        userId: user._id,
      });
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      return res
        .status(201)
        .json({ message: "Note created successfully", noteData });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const { id } = req.params;
    if (req.user.id !== id) {
      return res
        .status(401)
        .json({ message: "you are not the owner of this note" });
    }
    const note = await UserModel.findById(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    if (title) {
      note.title = title;
    }
    if (content) {
      note.content = content;
    }
    await note.save();
    return res.status(200).json({ message: "Note updated successfully", note });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const replaceNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const { id } = req.params;
    if (req.user.id !== id) {
      return res
        .status(401)
        .json({ message: "you are not the owner of this note" });
    }
    const note = await UserModel.findById(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and content are required" });
    }
    note.title = title;
    note.content = content;
    await note.save();
    return res
      .status(200)
      .json({ message: "Note replaced successfully", note });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
export const updateAllNotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!req.user.id) {
      return res.status(401).json({ message: "User not found" });
    }
    const note = await UserModel.findById(req.user.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    const noteData = await UserModel.findByIdAndUpdate(
      req.user.id,
      { title, content },
      { new: true },
    );
    return res
      .status(200)
      .json({ message: "Note updated successfully", noteData });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.id !== id) {
      return res
        .status(401)
        .json({ message: "you are not the owner of this note" });
    }
    const note = await UserModel.findById(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    const noteData = await UserModel.findByIdAndDelete(id);
    return res
      .status(200)
      .json({ message: "Note deleted successfully", noteData });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getNote = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const userId = req.user.id;
    if (!userId) {
      return res.status(401).json({ message: "User not found" });
    }

    const data = await NoteModel.find({ userId })
      .limit(limit)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    return res.status(200).json({ message: "Notes found", page, limit, data });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.id !== id) {
      return res
        .status(401)
        .json({ message: "you are not the owner of this note" });
    }
    const note = await NoteModel.findById(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    return res.status(200).json({ message: "Note found", note });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getNoteByContent = async (req, res) => {
  try {
    const { content } = req.query;
    if (!content) {
      return res.status(400).json({ message: "Content is required" });
    }
    const note = await NoteModel.find({ content });
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    return res.status(200).json({ message: "Note found", note });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getNoteWithUser = async (req, res) => {
  try {
    const userId = req.user.id;
    if (!userId) {
      return res.status(401).json({ message: "User not found" });
    }
    const notes = await NoteModel.find({ userId }).populate({
      path: "userId",
      select: "email",
    });
    return res.status(200).json({ message: "Notes found", notes });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllNotesAggregate = async (req, res) => {
  try {
    const searchTitle = req.query.title || "";
    const userId = req.user.id;
    if (!userId) {
      return res.status(401).json({ message: "User not found" });
    }
    if (!searchTitle) {
      const searchData = await NoteModel.find({ userId }).populate({
        path: "userId",
        select: "name email",
      });
      return res.status(200).json({ message: "Notes found", searchData });
    }
    if (searchTitle) {
      const searchData = await NoteModel.find({
        userId,
        title: { $regex: searchTitle, $options: "i" },
      }).populate({ path: "userId", select: "name email" });
      return res.status(200).json({ message: "Notes found", searchData });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteAllNotes = async (req, res) => {
  try {
    const userId = req.user.id;
    if (!userId) {
      return res.status(401).json({ message: "User not found" });
    }
    const notes = await NoteModel.deleteMany({ userId });
    return res.status(200).json({ message: "Notes deleted", notes });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
