import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import Header from "../../core/components/Header";
import { MainStackParams } from "../../navigation/MainStack";
import { ActivityType } from "../../types/ActivityType";
import { CreateNewGigForm } from "./components/CreateNewGigForm";
import { CreateNewPostForm } from "./components/CreateNewPostForm";
import { CreateNewServiceForm } from "./components/CreateNewServiceForm";
import { CreateNewTripForm } from "./components/CreateNewTripForm";

export type CreateNewActivityScreenParams = {
  type: ActivityType;
};

type Props = NativeStackScreenProps<MainStackParams, "CreateNewActivityScreen">;

export const CreateNewActivityScreen = (props: Props) => {
  const { type } = props.route.params;

  const getTitle = () => {
    switch (type) {
      case "trip":
        return "Add a Trip";
      case "post":
        return "Add a Post";
      case "service":
        return "Add a Service";
      case "gig":
        return "Add a Gig";
      default:
        return "Create New Activity";
    }
  };

  const renderForm = () => {
    switch (type) {
      case "trip":
        return <CreateNewTripForm />;
      case "post":
        return <CreateNewPostForm />;
      case "service":
        return <CreateNewServiceForm />;
      case "gig":
        return <CreateNewGigForm />;
      default:
        return <></>; // Handle other types or show an error
    }
  };

  return (
    <>
      <Header
        title={getTitle()}
        titleShown
        firstButtonLeft={{
          iconName: "Back",
          onClick: () => props.navigation.goBack(),
        }}
      />
      {renderForm()}
    </>
  );
};
