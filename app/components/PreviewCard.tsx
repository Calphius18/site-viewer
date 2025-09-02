import Link from 'next/link';

interface PreviewCardProps {
  website: {
    name: string;
    url: string;
  };
}

const PreviewCard = ({ website }: PreviewCardProps) => {
  const previewData = {
    title: `${website.name} cannot be embedded`,
    description: `Sorry, ${website.name} cannot be displayed directly here due to security policies (X-Frame-Options or CSP). You can visit the site by clicking the link below.`,
    imageUrl: 'https://via.placeholder.com/600x400.png?text=Preview+Blocked',
  };

  return (
    <div className="p-8 flex flex-col items-center text-center bg-gray-50 rounded-lg h-full justify-center">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">{previewData.title}</h2>
      <img
        src={previewData.imageUrl}
        alt="Website preview placeholder"
        className="w-full max-w-sm rounded-md mb-4 shadow-sm"
      />
      <p className="text-gray-600 mb-6 max-w-lg">{previewData.description}</p>
      <Link
        href={website.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-blue-500 text-black font-bold py-2 px-6 rounded-md hover:bg-blue-600 transition-colors"
      >
        Visit Website
      </Link>
    </div>
  );
};

export default PreviewCard;
