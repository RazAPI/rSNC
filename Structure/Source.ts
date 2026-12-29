// [rSNC::Services::UtilityService]
export interface UtilityService
{
   // [rSNC::Services::UtilityService::GetGlobalStruct]
   // Environment of the function at the given stack level (default 1)
   GetGlobalStruct(Level?: number): { [Key: string]: unknown };

   // [rSNC::Services::UtilityService::Call]
   // pcalls Action, warns and returns nothing if it errors
   Call(Library: string, Action: () => unknown, Message: string): LuaTuple<[Success: true, Result: unknown] | [Success: undefined, Result: undefined]>;

   // [rSNC::Services::UtilityService::Time]
   // Seconds Action took, then whatever Action returned
   Time<A extends unknown[], R>(Action: (...args: A) => R, ...args: A): LuaTuple<R extends LuaTuple<infer T extends unknown[]> ? [Elapsed: number, ...Results: T] : [Elapsed: number, Result: R]>;

   // [rSNC::Services::UtilityService::Debug]
   // Prints only while RNCConfig.Debugging is on
   Debug(Message: string): void;

   // [rSNC::Services::UtilityService::GetPointer]
   // Returns the address of the object stored in memory by Luau
   GetPointer(Module: unknown): string;

   // [rSNC::Services::UtilityService::CaptureClosure]
   // Looks up a dotted path such as "string.byte" in the environment
   CaptureClosure(Closure: string): unknown;
}

// [rSNC::Services::TelemetryService]
export interface TelemetryService
{
   // [rSNC::Services::TelemetryService::Store]
   Store: { [Global: string]: unknown };

   // [rSNC::Services::TelemetryService::Log]
   // Anything called by this function will be tracked by the communication module.
   Log(Global: string, Value: unknown): void;

   // [rSNC::Services::TelemetryService::Get]
   // Returns an already existing LogValue
   Get(Global: string): unknown;
}

// [rSNC::Services::ScoringService]
export interface ScoringService
{
   // [rSNC::Services::ScoringService::Passes]
   Passes: number;

   // [rSNC::Services::ScoringService::Fails]
   Fails: number;

   // [rSNC::Services::ScoringService::Tested]
   Tested: number;

   // [rSNC::Services::ScoringService::Passed]
   Passed: Map<string, true>;

   // [rSNC::Services::ScoringService::Failed]
   Failed: Map<string, true>;

   // [rSNC::Services::ScoringService::GetPasses]
   // Returns the amount of functions that passed
   GetPasses(): number;

   // [rSNC::Services::ScoringService::GetPassed]
   // Returns a table containing all functions that passed
   GetPassed(): string[];

   // [rSNC::Services::ScoringService::GetFailures]
   // Returns the amount of functions that failed
   GetFailures(): number;

   // [rSNC::Services::ScoringService::GetFailed]
   // Returns a table containing all functions that failed
   GetFailed(): string[];
}

// [rSNC::Services::TestingService]
export interface TestingService
{
   // [rSNC::Services::TestingService::Counting]
   // This determines whether testing a function should NOT count it as a test (Doesn't store it as passed, failed, or tested)
   Counting: boolean;

   // [rSNC::Services::TestingService::ReportedPassed]
   ReportedPassed: Map<string, true>;

   // [rSNC::Services::TestingService::ReportedFailed]
   ReportedFailed: Map<string, true>;

   // [rSNC::Services::TestingService::SetCounting]
   // Sets the boolean value of [rsNC::Services:TestingService::Counting]
   SetCounting(Bool: boolean): void;

   // [rSNC::Services::TestingService::Test]
   // Returns the condition as a boolean, or nothing without a FunctionName
   Test(Condition: unknown, Message: string, FunctionName: string | undefined): boolean | undefined;
}

// [rSNC::Services::TamperService]
export interface TamperService
{
   // [rSNC::Services::TamperService::IsNative]
   // True if Function looks like a real C closure called Name
   IsNative(Function: unknown, Name: string): boolean;

   // [rSNC::Services::TamperService::IsWrapped]
   // True if Call behaves like a wrapper around another function
   IsWrapped(Call: Callback): boolean;
}

// [rSNC::Services::ScriptService]
// All-round LocalScript/ModuleScript/Script checker
export interface ScriptService
{
   // [rSNC::Services::ScriptService::Classes]
   // Class names that count as scripts
   Classes: { [ClassName: string]: true };

   // [rSNC::Services::ScriptService::Client]
   Client: Enum.RunContext;

   // [rSNC::Services::ScriptService::GetScriptContext]
   // Returns the RunContext of a Script. Anything that is returned that isn't RunContext is an error message.
   GetScriptContext(Script: Instance): Enum.RunContext | "INVALID_SCRIPT_CAPABILITIES" | number;

   // [rSNC::Services::ScriptService::IsClient]
   // Whether a Script runs on the client (assumed true if unreadable), nothing for non-scripts.
   IsClient(Script: unknown): boolean | undefined;

   // [rSNC::Services::ScriptService::ZwFindObject]
   // Whether ObjectNeeded is a descendant of ToObject. Filters Instances, not scripts
   ZwFindObject(ToObject: Instance, ObjectNeeded: Instance): boolean | undefined;
}

// [rSNC::Services::ElementService]
// Properties here, not methods: these are called with "." in Luau
export interface ElementService
{
   // [rSNC::Services::ElementService::New]
   // Returns nothing when given a parent
   New: <T extends keyof CreatableInstances>(
      ClassName: T,
      Properties: Partial<WritableInstanceProperties<CreatableInstances[T]>> | Instance,
   ) => CreatableInstances[T] | undefined;

   // [rSNC::Services::ElementService::Clone]
   // Clones an object. Allows "userdata" for Object support.
   Clone: (Object: unknown) => Instance | 0;

   // [rSNC::Services::ElementService::Object]
   // Userdata proxy around a new Instance (Used for type-checking)
   Object: <T extends keyof CreatableInstances>(
      ClassName: T,
      Properties?: Partial<WritableInstanceProperties<CreatableInstances[T]>>,
   ) => CreatableInstances[T];
}

// [rSNC::Services::SupportService]
export interface SupportService
{
   // [rSNC::Services::SupportService::Cache]
   Cache: defined[];

   // [rSNC::Services::SupportService::Is]
   // Is Table[Name] (or any of the names) of type ObType
   Is(ObType: string, Table: object, Name: string | string[]): boolean;

   // [rSNC::Services::SupportService::GetCache]
   // Last value cached by [rSNC::Services::SupportService::Is]
   GetCache(): unknown;

   // [rSNC::Services::SupportService::Setup]
   // Checks for dependencies, rSNC will NOT run before calling this function.
   Setup(): LuaTuple<[
      AgentName: string,
      AgentEnv: { [Key: string]: unknown },
      AgentId: string | number,
      IsEnv: boolean,
      IsId: boolean,
   ]>;
}
