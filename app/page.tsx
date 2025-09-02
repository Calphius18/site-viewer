'use client';

import { useState } from 'react';
import IframeComponent from './components/IframeComponent';
import PreviewCard from './components/PreviewCard';

interface Website {
  name: string;
  url: string;
  description: string;
}

const websites: Website[] = [{
  name: "Product API",
  url: "https://tradia-admin-service.dev.tradia.store/swagger/v1/swagger.json",
  description: "Manage products, categories, and inventory"
},
{
  name: "User API",
  url: "https://tradia-user-service.dev.tradia.store/swagger/v1/swagger.json",
  description: "Handle user accounts, authentication, and profiles"
},
{
  name: "Payment API",
  url: "https://tradia-payment-service.dev.tradia.store/swagger/v1/swagger.json",
  description: "Process payments, refunds, and transactions"
},
{
  name: "Petstore API",
  url: "https://petstore.swagger.io/v2/swagger.json",
  description: "A classic example of Swagger docs"
},
{ name: 'Google', url: 'https://www.google.com', description: "A classic example of Swagger docs"},
  { name: 'Wikipedia', url: 'https://www.wikipedia.org', description: "A classic example of Swagger docs"},


];

export default function HomePage() {
  const [selectedWebsite, setSelectedWebsite] = useState<Website | null>(null);
  const [isIframeBlocked, setIsIframeBlocked] = useState(false);

  const handleSelect = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const url = event.target.value;
    const site = websites.find(w => w.url === url);
    setSelectedWebsite(site || null);
    setIsIframeBlocked(false);
  };

  const handleIframeLoadError = () => {
    console.error("Iframe failed to load. Likely blocked by security headers.");
    setIsIframeBlocked(true);
  };

  return (
    <div className="container mx-auto p-4 max-w-5xl h-screen flex flex-col">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-gray-900">Website Viewer</h1>

      <div className="mb-6">
        <label htmlFor="website-select" className="block text-lg font-semibold text-gray-700 mb-2">
          Select a website to view:
        </label>
        <select
          id="website-select"
          onChange={handleSelect}
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 text-black focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md shadow-sm"
        >
          <option value="">-- Please select an option --</option>
          {websites.map((site) => (
            <option key={site.url} value={site.url}>
              {site.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-grow border border-gray-200 rounded-lg shadow-xl overflow-hidden bg-white">
        {selectedWebsite ? (
          <div className="w-full h-full">
            {isIframeBlocked ? (
              <PreviewCard website={selectedWebsite} />
            ) : (
              <IframeComponent
                url={selectedWebsite.url}
                onLoadError={handleIframeLoadError}
              />
            )}
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-xl">
            Select a website to view its content here.
          </div>
        )}
      </div>
    </div>
  );
}
