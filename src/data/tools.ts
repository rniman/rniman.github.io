const textExporterVersion = 'v1.0.1';
const learningVersion = 'v1.0.1';

export const tools = [
  {
    slug: 'learning-app',
    title: 'Learning App',
    category: 'TOOL / WINDOWS',
    description: '과목별 Markdown 문서에서 진도와 다음 과제를 읽어 보여 주는 Windows 학습 서재입니다. 수업 중에 떠오른 질문을 메모하고 Codex에서 이어서 공부할 수 있습니다.',
    tags: ['C#', 'WPF', '.NET 10', 'Markdown'],
    version: learningVersion,
    sourceUrl: 'https://github.com/rniman/Learning-App',
    downloadFile: `Learning-${learningVersion.slice(1)}-win-x64.zip`,
    downloadLabel: 'Windows x64 ZIP 다운로드',
    guidePath: 'Library/사용%20안내.md',
  },
  {
    slug: 'material-forge',
    title: 'Material Forge',
    category: 'TOOL / BROWSER',
    description: '브라우저에서 벽돌·돌·콘크리트·타일 재질을 만들고, 3D로 표면을 확인한 뒤 텍스처 맵 5종을 내보냅니다.',
    tags: ['Procedural Texture', '3D 미리보기', '채널 패킹'],
    version: 'v1.0.0',
    sourceUrl: 'https://github.com/rniman/material-forge',
    downloadFile: 'material_forge.html',
    downloadLabel: 'HTML 다운로드',
    guidePath: 'docs/USER_GUIDE.md',
  },
  {
    slug: 'text-exporter',
    title: 'DX12 Text Atlas Exporter',
    category: 'TOOL / WINDOWS',
    description: '게임 메뉴와 대사를 투명 PNG 아틀라스로 묶고, 문장별 UV 좌표를 JSON으로 저장합니다.',
    tags: ['Texture Atlas', 'UV 미리보기', 'PNG · JSON'],
    version: textExporterVersion,
    sourceUrl: 'https://github.com/rniman/TextExporter',
    downloadFile: `TextExporter-${textExporterVersion}-windows.zip`,
    downloadLabel: 'Windows ZIP 다운로드',
    guidePath: 'docs/user-guide.md',
  },
] as const;
