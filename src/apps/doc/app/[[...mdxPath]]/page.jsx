// SPDX-FileCopyrightText: 2026 Ján Letko / LTK Solutions
// SPDX-License-Identifier: EUPL-1.2

import { generateStaticParamsFor, importPage } from 'nextra/pages';
import { useMDXComponents as getMDXComponents } from '../../mdx-components.js';

export const generateStaticParams = generateStaticParamsFor('mdxPath');

export async function generateMetadata(props) {
  const params = await props.params;
  const { metadata } = await importPage(params.mdxPath);
  return metadata;
}

const Wrapper = getMDXComponents().wrapper;

/**
 * content/ is generated from docs/ by scripts/mirror-content.mjs. The "edit
 * this page" link must lead to the original file, so undo the renames here:
 * content/domain/index.mdx → domain/README.md, content/index.mdx → index.md.
 */
function toSourcePath(filePath) {
  return filePath
    .replace(/^.*?content\//, '')
    .replace(/\/index\.mdx$/, '/README.md')
    .replace(/\.mdx$/, '.md');
}

export default async function Page(props) {
  const params = await props.params;
  const {
    default: MDXContent,
    toc,
    metadata,
    sourceCode,
  } = await importPage(params.mdxPath);

  return (
    <Wrapper toc={toc} metadata={{ ...metadata, filePath: toSourcePath(metadata.filePath) }} sourceCode={sourceCode}>
      <MDXContent {...props} params={params} />
    </Wrapper>
  );
}
