import React from 'react';

type EntryType<T = React.ReactNode> = { id: string; entry: T };
type ValuesType<T = React.ReactNode> = EntryType<T>[];
type RegisterType<T = React.ReactNode> = (entry: T) => () => void;

type SlotContextProviderProps = { children: React.ReactNode };

export const createSlotContext = <T = React.ReactNode,>(name: string) => {
  const valuesContext = React.createContext<ValuesType<T> | null>(null);
  const defaultRegister: RegisterType<T> = () => () => void 0;
  const registerContext = React.createContext<RegisterType<T>>(defaultRegister);

  const useSlots = () => {
    const values = React.useContext(valuesContext);
    return values;
  };

  const Outlet: React.FC = () => {
    const values = useSlots();
    if (!values?.length) return null;

    return (
      <>
        {values.map(({ id, entry }) => (
          <React.Fragment key={id}>{entry as React.ReactNode}</React.Fragment>
        ))}
      </>
    );
  };

  const Provider: React.FC<SlotContextProviderProps> = ({ children }) => {
    const [valuesMap, setValuesMap] = React.useState<ValuesType<T>>([]);
    const register = React.useCallback((entry: T) => {
      const uuid = crypto.randomUUID();
      setValuesMap(old => [...old, { id: uuid, entry }]);

      return () => {
        setValuesMap(old => old.filter(entry => entry.id !== uuid));
      };
    }, []);

    return (
      <registerContext.Provider value={register}>
        <valuesContext.Provider value={valuesMap}>
          {children}
        </valuesContext.Provider>
      </registerContext.Provider>
    );
  };

  const displayName = `${name}SlotProvider`;
  Provider.displayName = displayName;

  const Portal: React.FC<{ children: T }> = ({ children }) => {
    const register = React.useContext(registerContext);

    React.useEffect(() => {
      return register(children);
    }, [register, children]);

    return null;
  };

  const withSlotContext = <P extends object = {}>(
    Component: React.ComponentType<P>
  ) => {
    const WrappedComponent: React.FC<P> = (props: P) => {
      return (
        <Provider>
          <Component {...props} />
        </Provider>
      );
    };

    WrappedComponent.displayName = `${Component.displayName || 'Component'}With${displayName}`;

    return WrappedComponent;
  };

  return {
    Portal,
    Outlet,
    withSlotContext,
    useSlots,

    valuesContext,
    registerContext,
  };
};
