import { auth, signOut } from "@/auth"
import { Button } from "@/components/ui/button";
import ROUTES from "@/constants/routes";

const Home = async () => {
  const session = await auth();

  console.log("Session:", session);
  return (
    <div className="container mx-auto p-4 w-full h-screen flex items-center justify-center">
      <h1 className="text-3xl font-bold mb-4">Welcome to Dev Overflow</h1>

        <form action={async () => {
          "use server";
          await signOut({
            redirectTo: ROUTES.SIGN_IN
          });
        }}>
          <Button type="submit">Logout</Button>
        </form>
    </div>
  )
}

export default Home
