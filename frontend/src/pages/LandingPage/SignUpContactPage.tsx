import SignUp from './components/SignUp';
import IconLink from './components/IconLink';
import { IconBrandGithub, IconFileDescription } from "@tabler/icons-react";

const SignUpContactPage = () => {
	return (
		<>
			<div className="flex flex-col pt-24 pb-52 items-center">
				<h1 className="text-6xl font-bold py-5">
					Convinced? Get started now.
				</h1>
				<SignUp/>
			</div>
			<footer className="bg-green-200 h-24">
				<div className="flex flex-col justify-center items-center">
					<div className="flex flex-row pt-2">
						<IconLink href="https://github.com" LinkIcon={IconBrandGithub} />
						<IconLink href="https://ubc-cpsc455-2024s.github.io/project-04_trekkers/" LinkIcon={IconFileDescription} />
					</div>

					<p>© 2024 Trekkers.</p>
				</div>
			</footer>
		</>
	);
}

export default SignUpContactPage;