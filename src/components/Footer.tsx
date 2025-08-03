export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container-max section-padding">
        <div className="text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Abdramane Doumbia. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Built with Next.js and deployed on AWS Amplify
          </p>
        </div>
      </div>
    </footer>
  )
}