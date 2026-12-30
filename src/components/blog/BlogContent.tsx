import type { BlogContentBlock } from '@/data/blogs/types';

export default function BlogContent({
  blocks,
}: {
  blocks: BlogContentBlock[];
}) {
  return (
    <div className="mx-auto max-w-3xl rounded-[24px] border border-pink-color/25 bg-white/75 px-5 py-7 text-sm leading-8 text-neutral-600 shadow-[0_16px_45px_rgba(190,64,142,0.07)] sm:px-10 sm:py-12 sm:text-base">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;

        switch (block.type) {
          case 'heading': {
            const Heading = block.level === 2 ? 'h2' : 'h3';
            return (
              <Heading
                key={key}
                className="mb-4 mt-9 text-2xl font-normal leading-snug text-neutral-900 first:mt-0 sm:text-3xl"
              >
                {block.text}
              </Heading>
            );
          }
          case 'paragraph':
            return (
              <p key={key} className="my-5">
                {block.text}
              </p>
            );
          case 'quote':
            return (
              <blockquote
                key={key}
                className="my-7 border-l-2 border-dark-pink pl-5 text-lg italic text-neutral-700"
              >
                {block.text}
              </blockquote>
            );
          case 'bulletList':
            return (
              <ul key={key} className="my-5 list-disc space-y-2 pl-6 marker:text-dark-pink">
                {block.items.map((item, itemIndex) => (
                  <li key={`${key}-${itemIndex}`}>{item}</li>
                ))}
              </ul>
            );
          case 'numberList':
            return (
              <ol key={key} className="my-5 list-decimal space-y-2 pl-6 marker:font-bold marker:text-dark-pink">
                {block.items.map((item, itemIndex) => (
                  <li key={`${key}-${itemIndex}`}>{item}</li>
                ))}
              </ol>
            );
          case 'table':
            return (
              <div key={key} className="my-7 overflow-x-auto rounded-xl border border-pink-color/30">
                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                  <thead className="bg-light-color/70 text-neutral-800">
                    <tr>
                      {block.headers.map((header, headerIndex) => (
                        <th
                          key={`${key}-heading-${headerIndex}`}
                          scope="col"
                          className="border-b border-pink-color/30 px-4 py-3 font-bold"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr key={`${key}-row-${rowIndex}`} className="odd:bg-white/60">
                        {row.map((cell, cellIndex) => (
                          <td
                            key={`${key}-${rowIndex}-${cellIndex}`}
                            className="border-b border-pink-color/15 px-4 py-3 last:border-b-0"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
