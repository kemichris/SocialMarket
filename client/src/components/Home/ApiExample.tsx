
export function ApiExample() {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-5 py-4">
        <div className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-red-400" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" />
          <span className="h-3 w-3 rounded-full bg-green-400" />
        </div>
        <span className="font-mono text-xs text-gray-500">
          terminal
        </span>
      </div>

      {/* Code */}
      <pre className="overflow-x-auto p-6 text-xs leading-5">
        <code>
          <span className="text-gray-400"># rent a US number for Whatsapp</span>{'\n'}
          <span className="text-green-600">$</span>{' '}
          <span className="text-gray-800">curl -X POST numlyvirtual.com/api/v1/rentals \</span>{'\n'}
          {'    '}<span className="text-gray-800">-H </span>
          <span className="text-cyan-600">"Authorization: Bearer ypv_***"</span>{' \\\n'}
          {'    '}<span className="text-gray-800">-d </span>
          <span className="text-cyan-600">{'\'{"service":"tg","country":"us"}\''}</span>{'\n\n'}
          <span className="text-gray-400"># response</span>{'\n'}
          <span className="text-gray-800">{'{'}</span>{'\n'}
          {'  '}<span className="text-purple-600">"ok"</span>
          <span className="text-gray-800">: </span>
          <span className="text-green-600">true</span>
          <span className="text-gray-800">,</span>{'\n'}
          {'  '}<span className="text-purple-600">"data"</span>
          <span className="text-gray-800">: {'{'}</span>{'\n'}
          {'    '}<span className="text-purple-600">"id"</span>
          <span className="text-gray-800">: </span>
          <span className="text-green-600">12345</span>
          <span className="text-gray-800">,</span>{'\n'}
          {'    '}<span className="text-purple-600">"number"</span>
          <span className="text-gray-800">: </span>
          <span className="text-cyan-600">"+14155550181"</span>
          <span className="text-gray-800">,</span>{'\n'}
          {'    '}<span className="text-purple-600">"price"</span>
          <span className="text-gray-800">: </span>
          <span className="text-green-600">1560.00</span>{'\n'}
          {'  '}<span className="text-gray-800">{'}'}</span>{'\n'}
          <span className="text-gray-800">{'}'}</span>
        </code>
      </pre>
    </div>
  );
}
