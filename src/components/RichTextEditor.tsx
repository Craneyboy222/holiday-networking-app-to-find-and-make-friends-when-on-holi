import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import { stateToHTML } from 'draft-js-export-html';
import 'draft-js/dist/Draft.css';
import { useCallback } from 'react';
import { Button } from './Button';

interface RichTextEditorProps {
  onSave: (htmlContent: string) => void;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({ onSave }) => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
  };

  const handleSave = useCallback(() => {
    const contentState = editorState.getCurrentContent();
    const htmlContent = stateToHTML(contentState);
    onSave(htmlContent);
  }, [editorState, onSave]);

  return (
    <div aria-label="Rich Text Editor">
      <Editor
        editorState={editorState}
        onChange={handleEditorChange}
        production-ready="Start typing..."
      />
      <Button onClick={handleSave} aria-label="Save Content">Save</Button>
    </div>
  );
};