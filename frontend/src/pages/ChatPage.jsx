import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router";
import useAuthUser from "../hooks/useAuthUser.js";
import { useQuery } from "@tanstack/react-query";
import { getStreamToken } from "../lib/api.js";
import ChatLoader from "../components/ChatLoader.jsx";
import CallButton from "../components/CallButton.jsx";
import {
  Channel,
  ChannelHeader,
  Chat,
  MessageComposer,
  MessageList,
  Thread,
  ThreadHeader,
  WorkspaceNavigationProvider,
  defaultWorkspaceNavigation,
} from "stream-chat-react";

import { StreamChat, Thread as StreamThread } from "stream-chat";
import toast from "react-hot-toast";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

const ChatPage = () => {
  const { id: targetUserId } = useParams();

  const [chatClient, setChatClient] = useState(null);
  const [channel, setChannel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [thread, setThread] = useState(null);

  const { user: authUser } = useAuthUser();

  const { data: tokenData } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: !!authUser,
  });

  // Initialize Stream Chat
  useEffect(() => {
    const initChat = async () => {
      if (!tokenData?.token || !authUser) return;

      try {
        setLoading(true);

        const client = StreamChat.getInstance(STREAM_API_KEY);

        await client.connectUser(
          {
            id: authUser._id,
            name: authUser.fullName,
            image: authUser.profilePic,
          },
          tokenData.token,
        );

        const channelId = [authUser._id, targetUserId].sort().join("-");

        const currChannel = client.channel("messaging", channelId, {
          members: [authUser._id, targetUserId],
        });

        await currChannel.watch();

        setChatClient(client);
        setChannel(currChannel);
      } catch (error) {
        console.error("Error initializing chat:", error);
        toast.error("Could not connect to chat. Please try again");
      } finally {
        setLoading(false);
      }
    };

    initChat();
  }, [tokenData?.token, authUser, targetUserId]);


const handleVideoCall = async () => {
  if (!channel) {
    toast.error("Chat channel is not ready");
    return;
  }

  try {
    const callUrl = `${window.location.origin}/call/${channel.id}`;

    await channel.sendMessage({
      message: {
        text: `I've started a video call. Join me here: ${callUrl}`,
        attachments: [],
      },
    });

    toast.success("Video call link sent successfully!");
  } catch (error) {
    console.error("Video call message error:", error);
    toast.error("Could not send video call link");
  }
};

  // Workspace navigation
  const navigation = useMemo(
    () => ({
      ...defaultWorkspaceNavigation,

      closeThread: () => setThread(null),

      isThreadActive: (threadId) => threadId === thread?.id,

      isThreadDismissable: () => true,

      openThread: (target) => {
        if (!chatClient) return;

        const selectedThread =
          target instanceof StreamThread
            ? target
            : chatClient.threads.ensure({
                channel: target.channel,
                parentMessage: target.message,
              });

        setThread(selectedThread);
      },

      openChannels: channel ? [channel] : [],
      openThreads: thread ? [thread] : [],
    }),
    [chatClient, channel, thread],
  );

  if (loading || !chatClient || !channel) {
    return <ChatLoader />;
  }

  return (
    <div className="h-[93vh] w-full overflow-hidden">
      <Chat client={chatClient}>
        <WorkspaceNavigationProvider value={navigation}>
          <div className="flex h-full w-full overflow-hidden">
            {/* Main conversation */}
            <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
              <Channel channel={channel}>
                {/* Header and call button in one row */}
                <div className="flex w-full shrink-0 items-center border-b border-gray-200 bg-white [&>div>div]:!border-0">
                  <div className="min-w-0 flex-1">
                    <ChannelHeader />
                  </div>
                  <div className="shrink-0 px-3">
                    <CallButton handleVideoCall={handleVideoCall} />
                  </div>
                </div>

                <MessageList />
                <MessageComposer />
              </Channel>
            </div>

            {/* Thread panel */}
            {thread && (
              <div className="str-chat str-chat__theme-light flex min-w-0 flex-1 flex-col overflow-hidden">
                <Thread thread={thread}>
                  <ThreadHeader />
                  <MessageList />
                  <MessageComposer />
                </Thread>
              </div>
            )}
          </div>
        </WorkspaceNavigationProvider>
      </Chat>
    </div>
  );
};

export default ChatPage;
