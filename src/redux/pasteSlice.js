import { createSlice } from "@reduxjs/toolkit"
import toast, { Toaster } from "react-hot-toast";

// ======= DEFAULT CARDS =======
const defaultPastes = [
  {
    _id: "default-1",
    title: "Welcome 👋",
    content: "This is a default paste. You can edit, copy, share or delete it.",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "default-2",
    title: "Tips ✨",
    content:
      "• Create pastes\n• Edit anytime\n• Copy & Share\n• Stored locally\n• Fully private",
    createdAt: new Date().toISOString(),
  },
];

// ======= INITIAL STATE =======
// Try to get stored pastes from localStorage
const storedPastes = localStorage.getItem("pastes");

// If nothing is stored, use defaultPastes
const initialState = {
  pastes:
    storedPastes && JSON.parse(storedPastes).length > 0
      ? JSON.parse(storedPastes)
      : defaultPastes,
};

// Save to localStorage if nothing was stored (first-time users)
if (!storedPastes) {
  localStorage.setItem("pastes", JSON.stringify(initialState.pastes));
}

// ======= SLICE =======
export const pasteSlice = createSlice({
  name: "paste",
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const paste = action.payload;

      // Add to state
      state.pastes.push(paste);

      // Save updated pastes array to localStorage
      localStorage.setItem("pastes", JSON.stringify(state.pastes));

      // Show success message
      toast("Paste Created Successfully");
    },
    updateToPastes: (state, action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex((item) => item._id === paste._id);

      if (index >= 0) {
        state.pastes[index] = paste;
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("paste updated");
      }
    },
    resetAllpastes: (state, action) => {
      state.pastes = [];
      localStorage.remove('pastes');
    },
    removeToPastes: (state, action) => {
      const pasteId = action.payload;
      console.log(pasteId);
      const index = state.pastes.findIndex((item) => item._id === pasteId);

      if (index >= 0) {
        state.pastes.splice(index, 1);
        localStorage.setItem("pastes", JSON.stringify(state.pastes));

        toast.success("paste deleted");
      }
    },
  },
})

export const { addToPastes, updateToPastes, resetAllpastes, removeToPastes } = pasteSlice.actions
export default pasteSlice.reducer
