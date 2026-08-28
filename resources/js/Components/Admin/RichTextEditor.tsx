import { Editor } from '@tinymce/tinymce-react';
import { useRef } from 'react';

interface Props {
    value: string;
    onChange: (value: string) => void;
    height?: number;
}

const TINYMCE_API_KEY = 'ugxrwhi3mnbfg4op1ciibrke6nnnimt8tvhpruo6yflii3f9';

export default function RichTextEditor({ value, onChange, height = 420 }: Props) {
    const editorRef = useRef<{ getContent: () => string } | null>(null);

    return (
        <Editor
            apiKey={TINYMCE_API_KEY}
            onInit={(_evt, editor) => {
                editorRef.current = editor;
            }}
            value={value}
            onEditorChange={(content) => onChange(content)}
            init={{
                height,
                menubar: false,
                language: 'fr_FR',
                plugins: [
                    'advlist',
                    'autolink',
                    'lists',
                    'link',
                    'image',
                    'charmap',
                    'preview',
                    'anchor',
                    'searchreplace',
                    'visualblocks',
                    'code',
                    'fullscreen',
                    'insertdatetime',
                    'media',
                    'table',
                    'help',
                    'wordcount',
                    'paste',
                ],
                toolbar:
                    'undo redo | blocks | bold italic underline strikethrough | forecolor backcolor | ' +
                    'alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | ' +
                    'table link image media | removeformat code | preview fullscreen',
                paste_data_images: true,
                paste_merge_formats: true,
                paste_tab_spaces: 4,
                paste_webkit_styles: 'all',
                paste_retain_style_properties: 'all',
                table_default_attributes: { border: '1' },
                table_responsive_width: true,
                content_style:
                    'body { font-family: "Century Gothic", "Didact Gothic", sans-serif; font-size: 15px; line-height: 1.65; color: #1E293B; } ' +
                    'table { border-collapse: collapse; width: 100%; } td, th { border: 1px solid #cbd5e1; padding: 8px; }',
                branding: false,
                promotion: false,
                convert_urls: false,
            }}
        />
    );
}
