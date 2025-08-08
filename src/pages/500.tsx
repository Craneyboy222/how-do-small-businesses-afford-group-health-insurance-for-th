export default function Custom500() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold">500 - Server-side error occurred</h1>
      <p className="mt-4">Oops! Something went wrong on our end. Please try again later.</p>
    </div>
  );
}
