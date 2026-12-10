import Image from 'next/image';

export default function NexusmodeLogo() {
  return (
    <Image
      src="/nexusmode-logo.png"
      width={925}
      height={918}
      alt="Nexusmode"
      loading="eager"
      className="h-12 w-12 rounded-md md:h-28 md:w-28"
    />
  );
}
