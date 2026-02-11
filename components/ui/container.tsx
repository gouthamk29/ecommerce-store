interface ContainerProps {
  children: React.ReactNode;
}

//changes made deviating:add lg:max-w-4xl

const Container: React.FC<ContainerProps> = ({ children }) => {
  return (
    <div className="mx-auto max-w-2xl lg:max-w-6xl 2xl:max-w-7xl  md:max-w-4xl">
      {children}
    </div>
  );
};

export default Container;
