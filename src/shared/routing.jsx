import { createContext, useContext } from "react";

// Each router (React Router / TanStack Router) hands the shared components the few
// routing tools they need through this context. That is what lets one set of
// pages work with both routers.
//   name: label for the footer        Link: the router's <Link to="..."> component
//   useAppNavigate: hook returning navigate(path)    usePathname: hook returning the current path
//   alt: { label, href } link to the other router's version of the site
const RoutingContext = createContext(null);

export const RoutingProvider = RoutingContext.Provider;
export const useRouting = () => useContext(RoutingContext);

export function AppLink(props) {
  const { Link } = useRouting();
  return <Link {...props} />;
}
