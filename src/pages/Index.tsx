import { useGameState } from "@/hooks/useGameState";
import HomeScreen from "@/components/HomeScreen";
import SetupScreen from "@/components/SetupScreen";
import TeacherConfigScreen from "@/components/TeacherConfigScreen";
import LessonPlanScreen from "@/components/LessonPlanScreen";
import LobbyScreen from "@/components/LobbyScreen";
import CountdownScreen from "@/components/CountdownScreen";
import QuestionScreen from "@/components/QuestionScreen";
import RevealScreen from "@/components/RevealScreen";
import FactsScreen from "@/components/FactsScreen";
import ScoresScreen from "@/components/ScoresScreen";
import FinalScreen from "@/components/FinalScreen";

const Index = () => {
  const game = useGameState();

  switch (game.phase) {
    case "home":
      return (
        <HomeScreen
          onSelectMode={(mode) => {
            game.setMode(mode);
            game.setPhase(mode === "teacher" ? "teacher-config" : "setup");
          }}
        />
      );
    case "setup":
      return (
        <SetupScreen
          players={game.players}
          questionCount={game.questionCount}
          country={game.country}
          difficulty={game.difficulty}
          timePerQuestion={game.timePerQuestion}
          onAddPlayer={game.addPlayer}
          onRemovePlayer={game.removePlayer}
          onUpdateEmoji={game.updatePlayerEmoji}
          onSetQuestionCount={game.setQuestionCount}
          onSetCountry={game.setCountry}
          onSetDifficulty={game.setDifficulty}
          onSetTimePerQuestion={game.setTimePerQuestion}
          onContinue={() => game.setPhase("lobby")}
        />
      );
    case "teacher-config":
      return (
        <TeacherConfigScreen
          difficulty={game.difficulty}
          timePerQuestion={game.timePerQuestion}
          questionCount={game.questionCount}
          country={game.country}
          playStyle={game.playStyle}
          onSetDifficulty={game.setDifficulty}
          onSetTimePerQuestion={game.setTimePerQuestion}
          onSetQuestionCount={game.setQuestionCount}
          onSetCountry={game.setCountry}
          onSetPlayStyle={game.setPlayStyle}
          onGenerateLessonPlan={game.generateLessonPlan}
          onBack={() => game.setPhase("home")}
        />
      );
    case "lesson-plan":
      return (
        <LessonPlanScreen
          questions={game.gameQuestions}
          questionCount={game.questionCount}
          difficulty={game.difficulty}
          timePerQuestion={game.timePerQuestion}
          playStyle={game.playStyle}
          onLaunch={game.launchFromLessonPlan}
          onBack={() => game.setPhase("teacher-config")}
        />
      );
    case "lobby":
      return (
        <LobbyScreen
          gameId={game.gameId}
          players={game.players}
          playStyle={game.playStyle}
          mode={game.mode}
          onStart={game.startGame}
        />
      );
    case "countdown":
      return <CountdownScreen onComplete={() => game.setPhase("question")} />;
    case "question":
      return game.currentQuestion ? (
        <QuestionScreen
          question={game.currentQuestion}
          questionIndex={game.currentQuestionIndex}
          totalQuestions={game.gameQuestions.length}
          players={game.players}
          timePerQuestion={game.timePerQuestion}
          onSubmitAnswer={game.submitAnswer}
          onTimerEnd={game.revealAnswer}
          allAnswered={game.allAnswered}
        />
      ) : null;
    case "reveal":
      return game.currentQuestion ? (
        <RevealScreen
          question={game.currentQuestion}
          onContinue={game.showFacts}
        />
      ) : null;
    case "facts":
      return game.currentQuestion ? (
        <FactsScreen
          question={game.currentQuestion}
          onContinue={game.nextQuestion}
        />
      ) : null;
    case "scores":
      return (
        <ScoresScreen
          players={game.players}
          questionIndex={game.currentQuestionIndex}
          totalQuestions={game.gameQuestions.length}
          onContinue={game.proceedFromScores}
        />
      );
    case "final":
      return (
        <FinalScreen
          players={game.players}
          totalQuestions={game.gameQuestions.length}
          onPlayAgain={game.resetGame}
        />
      );
    default:
      return null;
  }
};

export default Index;
