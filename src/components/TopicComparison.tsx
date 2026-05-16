import { Box, Flex, Heading, Icon, Text } from "@chakra-ui/react"
import { Drawer, Portal, CloseButton } from "@chakra-ui/react"
import {
  LuBox,
  LuDatabase,
  LuPuzzle,
  LuCog,
  LuCpu,
  LuSignal,
  LuChartNetwork,
  LuBinary,
} from "react-icons/lu"
import type { Topic } from "@/data/topics"

const iconMap: Record<string, React.ElementType> = {
  LuBox,
  LuDatabase,
  LuPuzzle,
  LuCog,
  LuCpu,
  LuSignal,
  LuChartNetwork,
  LuBinary,
}

const difficultyColor: Record<string, string> = {
  Beginner: "green",
  Intermediate: "orange",
  Advanced: "red",
}

interface TopicComparisonProps {
  topics: Topic[]
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function TopicComparison({ topics, open, onOpenChange }: TopicComparisonProps) {
  return (
    <Drawer.Root open={open} onOpenChange={(e) => onOpenChange(e.open)} placement="end" size="xl">
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title>Pattern Comparison</Drawer.Title>
            </Drawer.Header>
            <Drawer.Body>
              <Box overflowX="auto">
                <Box minW="900px">
                  {/* Header Row */}
                  <Flex
                    bg="bg.muted"
                    borderBottomWidth="1px"
                    borderColor="border"
                    position="sticky"
                    top="0"
                    zIndex="1"
                  >
                    <Flex w="160px" minW="160px" p="3" align="center">
                      <Text fontSize="xs" fontWeight="bold" color="fg.muted" textTransform="uppercase" letterSpacing="wide">
                        Pattern
                      </Text>
                    </Flex>
                    <Flex flex="1" p="3" align="center">
                      <Text fontSize="xs" fontWeight="bold" color="fg.muted" textTransform="uppercase" letterSpacing="wide">
                        Best For
                      </Text>
                    </Flex>
                    <Flex w="120px" minW="120px" p="3" align="center">
                      <Text fontSize="xs" fontWeight="bold" color="fg.muted" textTransform="uppercase" letterSpacing="wide">
                        Level
                      </Text>
                    </Flex>
                    <Flex flex="1" p="3" align="center">
                      <Text fontSize="xs" fontWeight="bold" color="fg.muted" textTransform="uppercase" letterSpacing="wide">
                        Key Trade-off
                      </Text>
                    </Flex>
                  </Flex>

                  {/* Data Rows */}
                  {topics.map((topic, index) => {
                    const IconComponent = iconMap[topic.iconName] || LuBox
                    const isEven = index % 2 === 0

                    return (
                      <Flex
                        key={topic.id}
                        bg={isEven ? "transparent" : "bg.subtle"}
                        borderBottomWidth="1px"
                        borderColor="border"
                        _hover={{ bg: "bg.muted" }}
                        transition="background 0.15s"
                      >
                        <Flex w="160px" minW="160px" p="3" align="center" gap="2">
                          <Flex
                            w="6"
                            h="6"
                            borderRadius="sm"
                            bg={`${topic.colorPalette}.100`}
                            color={`${topic.colorPalette}.600`}
                            _dark={{
                              bg: `${topic.colorPalette}.900`,
                              color: `${topic.colorPalette}.300`,
                            }}
                            align="center"
                            justify="center"
                            flexShrink={0}
                          >
                            <Icon fontSize="xs">
                              <IconComponent />
                            </Icon>
                          </Flex>
                          <Text fontSize="xs" fontWeight="semibold" color="fg" truncate>
                            {topic.title.split(" (")[0]}
                          </Text>
                        </Flex>
                        <Flex flex="1" p="3" align="center">
                          <Text fontSize="xs" color="fg.muted" lineHeight="short">
                            {topic.shortDescription}
                          </Text>
                        </Flex>
                        <Flex w="120px" minW="120px" p="3" align="center">
                          <Box
                            fontSize="2xs"
                            px="1.5"
                            py="0.5"
                            borderRadius="sm"
                            bg={`${difficultyColor[topic.difficulty]}.100`}
                            color={`${difficultyColor[topic.difficulty]}.700`}
                            _dark={{
                              bg: `${difficultyColor[topic.difficulty]}.900`,
                              color: `${difficultyColor[topic.difficulty]}.300`,
                            }}
                            fontWeight="medium"
                          >
                            {topic.difficulty}
                          </Box>
                        </Flex>
                        <Flex flex="1" p="3" align="center">
                          <Text fontSize="xs" color="fg.muted" lineHeight="short">
                            {topic.keyConcepts[0]}
                          </Text>
                        </Flex>
                      </Flex>
                    )
                  })}
                </Box>
              </Box>
            </Drawer.Body>
            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  )
}
