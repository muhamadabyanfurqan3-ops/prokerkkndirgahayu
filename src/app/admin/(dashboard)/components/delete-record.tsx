"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Trash2 } from "lucide-react";
import { deleteRecordAction, type MutationState } from "../actions";
import type { AdminModule } from "@/lib/admin/modules";

const initialState: MutationState = { error: null, message: null };

function DeleteSubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending} type="submit" className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-red-800 hover:bg-red-50 disabled:opacity-60"><Trash2 size={14} aria-hidden="true" />{pending ? "Menghapus…" : "Hapus"}</button>;
}

export function DeleteRecord({ module, recordId }: { module: AdminModule; recordId: string }) {
  const action = deleteRecordAction.bind(null, module, recordId);
  const [state, formAction] = useActionState(action, initialState);
  return (
    <div className="flex flex-col items-start gap-1">
      <form action={formAction} onSubmit={(event) => {
        if (!window.confirm("Hapus data ini? Tindakan ini tidak dapat dibatalkan.")) event.preventDefault();
      }}>
        <DeleteSubmitButton />
      </form>
      {state.error && <span role="alert" className="max-w-40 text-xs text-red-800">{state.error}</span>}
      {state.message && <span role="status" className="text-xs text-secondary">{state.message}</span>}
    </div>
  );
}
