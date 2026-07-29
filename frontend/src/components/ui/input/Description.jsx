"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import { useEffect, useState } from "react";
import StarterKit from "@tiptap/starter-kit";
import Image from "next/image";

const DEFAULT_CONTENT = `
<p><strong>Deskripsi Pekerjaan</strong></p>
<p>
Sebagai [Posisi Lowongan], Anda akan berpartisipasi dalam proses pembangunan
aplikasi yang sedang dibangun dalam perusahaan [Nama Perusahaan]. Anda juga
diharapkan mampu bekerja dalam tim.
</p>
<p></p>
<p><strong>Tanggung Jawab</strong></p>
<ul>
  <li>Membuat atau memodifikasi program yang sudah ada.</li>
  <li>Bertanggung jawab dalam mengelola program.</li>
</ul>
`;

export default function Description({ value, onChange, required }) {
  const [, forceUpdate] = useState(0);

  const editor = useEditor({
    extensions: [StarterKit, Image],
    content: value || DEFAULT_CONTENT,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "prose-editor",
      },
    },

    onUpdate: ({ editor }) => onChange(editor.getHTML()),

    onSelectionUpdate: () => forceUpdate((v) => v + 1),

    onTransaction: () => forceUpdate((v) => v + 1),
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || DEFAULT_CONTENT);
    }
  }, [editor, value]);

  const isMarkActive = (mark) =>
    editor.isActive(mark) ||
    editor.state.storedMarks?.some(
      (storedMark) => storedMark.type.name === mark
    );

  if (!editor) return null;

  const setLink = () => {
    let href = window.prompt("Masukkan URL");

    if (!href) return;

    if (!/^https?:\/\//i.test(href)) {
      href = `https://${href}`;
    }

    editor.chain().focus().setLink({ href }).run();
  };

  return (
    <div className="description">
      <div className="description-header">
        <div className="wrapper">
          <button
            type="button"
            className={isMarkActive("bold") ? "active" : ""}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <Image
              src="/icons/editor/bold.svg"
              alt="Icon Bold"
              width={16}
              height={16}
            />
          </button>

          <button
            type="button"
            className={editor.isActive("italic") ? "active" : ""}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <Image
              src="/icons/editor/italic.svg"
              alt="Icon Italic"
              width={16}
              height={16}
            />
          </button>

          <button
            type="button"
            className={editor.isActive("underline") ? "active" : ""}
            onClick={() => editor.chain().focus().toggleUnderline().run()}
          >
            <Image
              src="/icons/editor/underline.svg"
              alt="Icon Underline"
              width={16}
              height={16}
            />
          </button>
        </div>

        <span />

        <div className="wrapper">
          <button
            type="button"
            className={editor.isActive("link") ? "active" : ""}
            onClick={setLink}
          >
            <Image
              src="/icons/editor/link.svg"
              alt="Icon Link"
              width={16}
              height={16}
            />
          </button>

          <button type="button">
            <Image
              src={"/icons/editor/image.svg"}
              alt="Icon Image"
              width={16}
              height={16}
            />
          </button>

          <button
            type="button"
            className={editor.isActive("code") ? "active" : ""}
            onClick={() => editor.chain().focus().toggleCode().run()}
          >
            <Image
              src="/icons/editor/code.svg"
              alt="Icon Code"
              width={16}
              height={16}
            />
          </button>
        </div>
      </div>

      <EditorContent editor={editor} />
    </div>
  );
}