"use client";

import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useState } from "react";

/**
 * Rich-text editor (TipTap). The HTML is kept in a hidden input named `name`
 * so it is submitted with the form. The server sanitises it again before saving.
 */
export function RichTextEditor({ name, initialHtml, invalid, describedBy }: { name: string; initialHtml: string; invalid?: boolean; describedBy?: string }) {
  const [html, setHtml] = useState(initialHtml);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        codeBlock: false,
        link: { openOnClick: false, autolink: true, protocols: ["http", "https", "mailto", "tel"], HTMLAttributes: { rel: "noopener noreferrer" } },
      }),
    ],
    content: initialHtml,
    editorProps: {
      attributes: {
        class: "prose-ics min-h-[360px] px-5 py-4 focus:outline-none",
        role: "textbox",
        "aria-multiline": "true",
        "aria-label": "Post content",
        ...(describedBy ? { "aria-describedby": describedBy } : {}),
      },
    },
    onUpdate: ({ editor: e }) => setHtml(e.isEmpty ? "" : e.getHTML()),
  });

  const active = useEditorState({
    editor,
    selector: ({ editor: e }) =>
      e
        ? {
            bold: e.isActive("bold"),
            italic: e.isActive("italic"),
            underline: e.isActive("underline"),
            strike: e.isActive("strike"),
            h2: e.isActive("heading", { level: 2 }),
            h3: e.isActive("heading", { level: 3 }),
            bullet: e.isActive("bulletList"),
            ordered: e.isActive("orderedList"),
            quote: e.isActive("blockquote"),
            link: e.isActive("link"),
            canUndo: e.can().undo(),
            canRedo: e.can().redo(),
          }
        : null,
  });

  const setLink = () => {
    if (!editor) return;
    const previous = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link address (https://..., mailto: or tel:). Leave empty to remove the link.", previous ?? "https://");
    if (url === null) return;
    if (url.trim() === "" || url.trim() === "https://") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    if (!/^(https?:\/\/|mailto:|tel:|\/)/i.test(url.trim())) {
      window.alert("Please enter a full address starting with https://, mailto:, tel: or /");
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  };

  const btn = (label: string, onClick: () => void, isActive?: boolean, disabled?: boolean, content?: React.ReactNode) => (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || !editor}
      aria-pressed={isActive}
      title={label}
      aria-label={label}
      className={`inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-semibold transition-colors disabled:opacity-40 ${
        isActive ? "bg-navy text-white" : "text-navy hover:bg-white"
      }`}
    >
      {content ?? label}
    </button>
  );

  return (
    <div className={`overflow-hidden rounded-xl border bg-white ${invalid ? "border-red-700" : "border-[#9fb0bf]"} focus-within:ring-2 focus-within:ring-aqua/40`}>
      <div role="toolbar" aria-label="Formatting" className="flex flex-wrap gap-1 border-b border-line bg-light p-2">
        {btn("Bold", () => editor?.chain().focus().toggleBold().run(), active?.bold, false, <b>B</b>)}
        {btn("Italic", () => editor?.chain().focus().toggleItalic().run(), active?.italic, false, <i>I</i>)}
        {btn("Underline", () => editor?.chain().focus().toggleUnderline().run(), active?.underline, false, <u>U</u>)}
        {btn("Strikethrough", () => editor?.chain().focus().toggleStrike().run(), active?.strike, false, <s>S</s>)}
        <span className="mx-1 w-px bg-line" aria-hidden="true" />
        {btn("Heading 2", () => editor?.chain().focus().toggleHeading({ level: 2 }).run(), active?.h2, false, "H2")}
        {btn("Heading 3", () => editor?.chain().focus().toggleHeading({ level: 3 }).run(), active?.h3, false, "H3")}
        {btn("Bullet list", () => editor?.chain().focus().toggleBulletList().run(), active?.bullet, false, "• List")}
        {btn("Numbered list", () => editor?.chain().focus().toggleOrderedList().run(), active?.ordered, false, "1. List")}
        {btn("Quote", () => editor?.chain().focus().toggleBlockquote().run(), active?.quote, false, "“ ”")}
        {btn("Link", setLink, active?.link, false, "Link")}
        {btn("Horizontal line", () => editor?.chain().focus().setHorizontalRule().run(), false, false, "―")}
        <span className="mx-1 w-px bg-line" aria-hidden="true" />
        {btn("Undo", () => editor?.chain().focus().undo().run(), false, !active?.canUndo, "↶")}
        {btn("Redo", () => editor?.chain().focus().redo().run(), false, !active?.canRedo, "↷")}
        {btn("Clear formatting", () => editor?.chain().focus().unsetAllMarks().clearNodes().run(), false, false, "Clear")}
      </div>
      <EditorContent editor={editor} />
      <input type="hidden" name={name} value={html} />
    </div>
  );
}
