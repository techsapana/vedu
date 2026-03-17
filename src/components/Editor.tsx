"use client";

import "@blocknote/core/fonts/inter.css";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import { useEffect, useRef } from "react";
import { lightDefaultTheme } from "@blocknote/mantine";
import dynamic from "next/dynamic";

interface EditorProps {
  value?: string;
  onChange?: (value: string) => void;
}

const toEditorBlocks = (value: string) => {
  if (!value) return [];

  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    return [
      {
        type: "paragraph",
        content: [{ type: "text", text: value }],
      },
    ];
  }

  return [];
};

// Lazy load editor content with ssr disabled
const EditorContent = dynamic(() => Promise.resolve(EditorContentComponent), {
  ssr: false,
});

function EditorContentComponent({
  value = "",
  onChange,
}: {
  value?: string;
  onChange?: (value: string) => void;
}) {
  const editor = useCreateBlockNote();
  const lastSyncedValue = useRef<string | null>(null);
  const isSyncingFromProps = useRef(false);

  // Keep editor content in sync with external value (e.g. when clicking Edit)
  useEffect(() => {
    if (!editor) return;
    if (lastSyncedValue.current === value) return;

    isSyncingFromProps.current = true;
    try {
      editor.replaceBlocks(editor.document, toEditorBlocks(value));
      lastSyncedValue.current = value;
    } finally {
      queueMicrotask(() => {
        isSyncingFromProps.current = false;
      });
    }
  }, [editor, value]);

  useEffect(() => {
    if (!editor) return;

    const unsubscribe = editor.onEditorContentChange(() => {
      if (isSyncingFromProps.current) return;
      if (onChange) {
        const content = JSON.stringify(editor.document);
        lastSyncedValue.current = content;
        onChange(content);
      }
    });

    return unsubscribe;
  }, [editor, onChange]);

  // Renders the editor instance using a React component.
  return (
    <div className="w-full min-h-96 border-2 border-gray-300 rounded-lg overflow-hidden">
      <BlockNoteView editor={editor} theme={lightDefaultTheme} />
    </div>
  );
}

// Our <Editor> component
export default function Editor(props: EditorProps) {
  return (
    <>
      <EditorContent {...props} />
    </>
  );
}
