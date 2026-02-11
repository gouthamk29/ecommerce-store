import Link from "next/link";
import Container from "./ui/container";
import MainNav from "./mainNav";
import NavBarActions from "./navbar-actions";
import getCategories from "@/actions/get-categories";

export default async function Navbar() {
  const categories = await getCategories();

  return (
    <div>
      <Container>
        <div className="relative px-4 sm:px-6 lg:px-8 flex h-16 items-center">
          <Link href="/" className="ml-4 flex lg:ml-0 gap-x-2">
            <p className="font-bold text-xl">STORE</p>
          </Link>
          <MainNav data={categories} />
          <NavBarActions />
        </div>
      </Container>
    </div>
  );
}
