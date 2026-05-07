"use client";
import { DeleteButtonProps } from "../_types/contact";
import { FiTrash } from "react-icons/fi";
import { useActionState } from "react";

const DeleteButton = ({ action, contact }: DeleteButtonProps) => {
  const [state, formAction] = useActionState(action, null);
  return (
    <form action={formAction} method="post">
      <input type="hidden" name="id" value={contact?.id} />
      <button
        type="submit"
        className="flex items-center px-3 py-1 gap-2 border border-red-300 rounded hover:bg-red-100 text-red-600"
        onClick={(e) => {
          if (
            !confirm(
              `Are you sure you want to delete the contact - "${contact?.name}"?`,
            )
          ) {
            e.preventDefault();
          }
        }}
      >
        <FiTrash className="text-red-600 text-lg" />
        Delete
      </button>
    </form>
  );
};

export default DeleteButton;
